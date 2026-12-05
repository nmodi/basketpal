import { useLoaderData, useParams, useNavigate } from '@remix-run/react';
import { json } from '@remix-run/node';
import { useEffect, useState, useRef } from 'react';

import OnCourtPlayers from '../components/OnCourtPlayers';
import Scoreboard from '../components/Scoreboard/Scoreboard';
import TeamStatsComparison from '../components/TeamStatsComparison';
import GamePreview from '../components/GamePreview';
import Postgame from '../components/Postgame';
import axios from '../util/axios';

export const loader = async ({ params }) => {
    const gameId = params.gameId;
    const scoreboardResponse = await axios.get(`/games/${gameId}`);
    const scoreboard = scoreboardResponse.data;

    if (scoreboard && scoreboard.gameStatus === 1) {
        return json({ boxscore: scoreboard });
    }

    const [boxscore, summary] = await Promise.all([
        axios.get(`/games/${gameId}/boxscore`),
        axios.get(`/games/${gameId}/summary`),
    ]);

    return json({ boxscore: boxscore.data, summary: summary.data });
};

const Minitron = () => {
    const { boxscore, summary } = useLoaderData();
    const [gameData, setGameData] = useState(boxscore);
    const queueRef = useRef([boxscore]);
    const params = useParams();
    const navigate = useNavigate();
    const [uiDelay, setUiDelay] = useState(0);
    const [activeTab, setActiveTab] = useState(null);

    const fetchInterval = 5000;
    const isGameStarted = gameData.gameStatus !== 1;
    const isGameInProgress = gameData.gameStatus === 2;
    const isGameOver = gameData.gameStatus === 3;

    const tabs = [];
    if (!isGameStarted) tabs.push({ id: 'preview', label: 'Game Preview' });
    if (isGameOver) tabs.push({ id: 'postgame', label: 'Postgame Report' });
    if (isGameStarted) tabs.push({ id: 'oncourt', label: 'On Court' });
    if (isGameStarted) tabs.push({ id: 'comparison', label: 'Team Comparison' });

    const currentTab = activeTab && tabs.find(t => t.id === activeTab) ? activeTab : tabs[0]?.id;

    useEffect(() => {
        const fetchData = async () => {
            let response;
            if (!isGameStarted) {
                response = await axios.get('/games');
            } else {
                response = await axios.get(`/games/${params.gameId}/boxscore`);
            }

            if (!isGameOver) {
                const newData = response.data;
                if (isGameInProgress) {
                    queueRef.current.push(newData);
                    const queueLength = (uiDelay / fetchInterval) - 1;
                    if (queueRef.current.length > queueLength) {
                        const nextData = queueRef.current.shift();
                        setGameData(nextData);
                    }
                }
            }
        };

        const interval = setInterval(fetchData, isGameStarted ? fetchInterval : 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', color: 'var(--fg)', width: '100%', minHeight: '100vh', background: 'var(--bg)' }}>
            <button
                className="btn btn--ghost"
                style={{ position: 'fixed', top: 'var(--sp-4)', left: 'var(--sp-4)', zIndex: 10 }}
                onClick={() => navigate('/nba')}
            >
                ← Back
            </button>

            <div style={{ paddingTop: 'var(--sp-7)' }}>
                <Scoreboard gameData={gameData} />
            </div>

            <div style={{ width: '100%', marginTop: 'var(--sp-2)' }}>
                <div className="tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            className="tab"
                            aria-selected={currentTab === tab.id}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div style={{ padding: 'var(--sp-5)' }}>
                    {currentTab === 'preview' && <GamePreview gameData={gameData} />}
                    {currentTab === 'postgame' && <Postgame gameData={gameData} summary={summary} />}
                    {currentTab === 'oncourt' && (
                        <div style={{ display: 'flex', gap: 'var(--sp-5)', width: '100%' }}>
                            <OnCourtPlayers gameData={gameData} isHome />
                            <OnCourtPlayers gameData={gameData} />
                        </div>
                    )}
                    {currentTab === 'comparison' && (
                        <TeamStatsComparison
                            leftTeam={gameData.homeTeam}
                            rightTeam={gameData.awayTeam}
                        />
                    )}
                </div>
            </div>

            {isGameInProgress && (
                <div style={{ display: 'flex', gap: 'var(--sp-3)', alignItems: 'center', padding: 'var(--sp-4) var(--sp-5)', borderTop: '1px solid var(--line)' }}>
                    <span className="caps">Broadcast Delay</span>
                    <select
                        className="select"
                        value={uiDelay}
                        onChange={e => setUiDelay(e.target.value)}
                    >
                        <option value={0}>None</option>
                        <option value={10000}>10s</option>
                        <option value={30000}>30s</option>
                        <option value={45000}>45s</option>
                        <option value={60000}>60s</option>
                        <option value={90000}>90s</option>
                        <option value={120000}>120s</option>
                    </select>
                </div>
            )}
        </div>
    );
};

export default Minitron;
