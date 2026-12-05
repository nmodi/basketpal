import ScoreBreakdown from './ScoreBreakdown';
import TeamScore from './TeamScore';

export default function Scoreboard({ gameData }) {
    const isLive = gameData.gameStatus === 2;

    return (
        <div style={{ width: '100%' }}>
            <div className="scoreboard">
                <TeamScore isHome gameData={gameData} />
                <div className="scoreboard__center">
                    {isLive && <span className="badge badge--live">Live</span>}
                    <div className="scoreboard__status">{gameData.gameStatusText}</div>
                </div>
                <TeamScore gameData={gameData} />
            </div>
            <ScoreBreakdown gameData={gameData} />
        </div>
    );
}
