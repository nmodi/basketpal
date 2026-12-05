export default function TeamScore({ gameData, isHome }) {
    const team = isHome ? gameData.homeTeam : gameData.awayTeam;
    const otherTeam = isHome ? gameData.awayTeam : gameData.homeTeam;

    const isGameInProgress = gameData.gameStatus === 2;
    const isGameOver = gameData.gameStatus === 3;
    const isTeamInBonus = team.inBonus === '1' && isGameInProgress;
    const isWinningTeam = isGameOver && team.score > otherTeam.score;

    const score = team.periodScores.reduce((acc, curr) => acc + curr, 0);
    const timeoutsRemaining = team.timeoutsRemaining ?? 0;
    const totalTimeouts = 4;

    return (
        <div className={`chyron chyron--${isHome ? 'home' : 'away'}`} data-team={team.teamTricode}>
            <div className="chyron__team">
                <span className="chyron__city">{team.teamCity}</span>
                <span className="chyron__name">{team.teamName}</span>
            </div>
            {(isTeamInBonus || isWinningTeam) && (
                <div className="chyron__meta">
                    {isTeamInBonus && <span className="badge badge--bonus">Bonus</span>}
                    {isWinningTeam && <span>🏆</span>}
                </div>
            )}
            <div className={`chyron__score${isWinningTeam ? ' chyron__score--winning' : ''}`}>
                {String(score).padStart(3, '0')}
            </div>
            {isGameInProgress && (
                <div className="chyron__timeouts">
                    {Array.from({ length: totalTimeouts }).map((_, i) => (
                        <div key={i} className={`chyron__to${i >= timeoutsRemaining ? ' chyron__to--used' : ''}`} />
                    ))}
                </div>
            )}
        </div>
    );
}
