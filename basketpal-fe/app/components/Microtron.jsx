import { useNavigate } from "@remix-run/react";
import dayjs from 'dayjs';
import { getLeague } from '../util/league';

function getCountdownLabel(gameTimeUTC) {
    const gameTime = new Date(gameTimeUTC);
    const diffMs = gameTime.getTime() - Date.now();
    if (diffMs <= 0) return 'STARTING SOON';
    const isToday = new Date().toDateString() === gameTime.toDateString();
    if (!isToday) return 'SCHEDULED';
    const totalMin = Math.floor(diffMs / 60000);
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return h > 0 ? `IN ${h}H ${m}M` : `IN ${m}M`;
}

export default function Microtron({ game }) {
    const navigate = useNavigate();
    const isScheduled = game.gameStatus === 1;
    const isLive = game.gameStatus === 2;
    const isFinal = game.gameStatus === 3;
    const gameTime = dayjs(game.gameTimeUTC).format('h:mm A');

    const homeScore = game.homeTeam.score ?? 0;
    const awayScore = game.awayTeam.score ?? 0;
    const homeWinning = isFinal && homeScore > awayScore;
    const awayWinning = isFinal && awayScore > homeScore;
    const homeLosing = isFinal && homeScore < awayScore;
    const awayLosing = isFinal && awayScore < homeScore;

    return (
        <div className="microtron" onClick={() => navigate(`/nba/g/${game.gameId}`)}>
            <div className="microtron__side microtron__side--home" data-team={game.homeTeam.teamTricode}>
                <div className="microtron__tricode">{game.homeTeam.teamTricode}</div>
                {(isLive || isFinal) && (
                    <div className={`microtron__score${homeWinning ? ' microtron__score--winning' : homeLosing ? ' microtron__score--losing' : ''}`}>
                        {homeScore}
                    </div>
                )}
            </div>

            <div className="microtron__center">
                {isScheduled ? (
                    <>
                        <div className="microtron__status">VS</div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--fg-muted)', marginTop: '4px' }}>
                            {gameTime}
                        </div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', color: 'var(--fg-dim)', marginTop: '2px' }}>
                            {getCountdownLabel(game.gameTimeUTC)}
                        </div>
                    </>
                ) : isLive ? (
                    <>
                        <span className="badge badge--live">Live</span>
                        {game.period != null && (
                            <div className="microtron__clock">Q{game.period}</div>
                        )}
                    </>
                ) : (
                    <span className="badge badge--final">Final</span>
                )}
            </div>

            <div className="microtron__side microtron__side--away" data-team={game.awayTeam.teamTricode}>
                <div className="microtron__tricode">{game.awayTeam.teamTricode}</div>
                {(isLive || isFinal) && (
                    <div className={`microtron__score${awayWinning ? ' microtron__score--winning' : awayLosing ? ' microtron__score--losing' : ''}`}>
                        {awayScore}
                    </div>
                )}
            </div>
        </div>
    );
}
