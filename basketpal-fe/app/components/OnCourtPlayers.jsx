import { hasTripleDouble, tripleDoubleWatch, getTrueShootingPercentage } from '../util/statFunctions';
import { getLeague } from '../util/league';
import PlayerImage from './common/PlayerImage';

export default function OnCourtPlayers({ gameData, isHome }) {
    const league = getLeague(gameData.gameId);
    const team = isHome ? gameData.homeTeam : gameData.awayTeam;
    const otherTeam = isHome ? gameData.awayTeam : gameData.homeTeam;
    const onCourtPlayers = team.onCourtPlayers;

    return (
        <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr auto auto auto', gap: 'var(--sp-4)', padding: 'var(--sp-3)', borderBottom: '1px solid var(--line-strong)' }}>
                <div />
                <div className="caps">Player</div>
                <div className="caps" style={{ textAlign: 'right', minWidth: '2ch' }}>PTS</div>
                <div className="caps" style={{ textAlign: 'right', minWidth: '2ch' }}>REB</div>
                <div className="caps" style={{ textAlign: 'right', minWidth: '2ch' }}>AST</div>
            </div>
            {onCourtPlayers.map(player => (
                <PlayerRow
                    key={player.personId}
                    player={player}
                    gameData={gameData}
                    team={team}
                    otherTeam={otherTeam}
                    league={league}
                />
            ))}
        </div>
    );
}

function getSignals(stats, gameData, team, otherTeam) {
    const signals = [];

    if (stats.points >= 30) {
        signals.push({ emoji: '🚀', label: `${stats.points} pts`, type: null });
    } else if (stats.points >= 20) {
        signals.push({ emoji: '📈', label: `${stats.points} pts`, type: null });
    }

    if (stats.threePointersMade > 4) {
        signals.push({ emoji: '💦', label: `${stats.threePointersMade} 3PT`, type: null });
    }

    if (stats.assists >= 8) {
        signals.push({ emoji: '🤝', label: `${stats.assists} ast`, type: null });
    }

    if (stats.reboundsTotal >= 8) {
        signals.push({ emoji: '💪', label: `${stats.reboundsTotal} reb`, type: null });
    }

    if (stats.foulsPersonal >= gameData.period + 1 || stats.foulsPersonal >= 4 || stats.foulsTechnical > 0) {
        signals.push({ emoji: '🚨', label: `${stats.foulsPersonal}F`, type: 'alert' });
    }

    if (stats.turnovers > 5) {
        signals.push({ emoji: '😵', label: `${stats.turnovers} TO`, type: 'alert' });
    }

    if (stats.fieldGoalsAttempted > 3 && getTrueShootingPercentage(stats) > 0.6) {
        signals.push({ emoji: '🔥', label: `${Math.round(getTrueShootingPercentage(stats) * 100)}% TS`, type: 'hot' });
    }

    if (stats.fieldGoalsAttempted > 3 && getTrueShootingPercentage(stats) < 0.45) {
        signals.push({ emoji: '🧊', label: `${Math.round(getTrueShootingPercentage(stats) * 100)}% TS`, type: 'cold' });
    }

    if (stats.blocks + stats.steals >= 4) {
        signals.push({ emoji: '🔒', label: `${stats.blocks}blk ${stats.steals}stl`, type: null });
    }

    if (hasTripleDouble(stats)) {
        signals.push({ emoji: '📊', label: 'Triple Double', type: null });
    } else if (tripleDoubleWatch(stats)) {
        signals.push({ emoji: '👀', label: 'TD Watch', type: null });
    }

    const teamMargin = team.score - otherTeam.score;
    if (stats.plusMinusPoints > 5 && stats.plusMinusPoints > teamMargin + 3) {
        signals.push({ emoji: '🔺', label: `+${stats.plusMinusPoints}`, type: null });
    }
    if (stats.plusMinusPoints < -5 && stats.plusMinusPoints < teamMargin - 3) {
        signals.push({ emoji: '🔻', label: `${stats.plusMinusPoints}`, type: 'alert' });
    }

    return signals;
}

function PlayerRow({ player, gameData, team, otherTeam, league }) {
    const signals = getSignals(player.stats, gameData, team, otherTeam);

    return (
        <div className="player-row">
            <div className="player-row__img">
                <PlayerImage league={league} playerId={player.playerId} />
            </div>
            <div>
                <div className="player-row__name">{player.name}</div>
                {signals.length > 0 && (
                    <div className="player-row__signals">
                        {signals.map((s, i) => (
                            <span key={i} title={s.label} className={`signal${s.type ? ` signal--${s.type}` : ''}`}>
                                <span className="signal__glyph">{s.emoji}</span>
                            </span>
                        ))}
                    </div>
                )}
            </div>
            <div className="player-row__stat">{player.stats.points}</div>
            <div className="player-row__stat">{player.stats.reboundsTotal}</div>
            <div className="player-row__stat">{player.stats.assists}</div>
        </div>
    );
}
