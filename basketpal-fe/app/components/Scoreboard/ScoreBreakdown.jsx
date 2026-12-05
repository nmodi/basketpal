import { getLeague } from "../../util/league";
import TeamIcon from '../common/TeamIcon';

export default function ScoreBreakdown({ gameData }) {
    const { homeTeam, awayTeam } = gameData;
    const homeScores = homeTeam.periodScores;
    const awayScores = awayTeam.periodScores;
    const league = getLeague(gameData.gameId);

    const maxPeriods = Math.max(homeScores.length, awayScores.length, 4);
    const colTemplate = `120px repeat(${maxPeriods}, 1fr) 1fr`;
    const periods = Array.from({ length: maxPeriods }, (_, i) => i + 1);

    const homeTotal = homeScores.reduce((acc, curr) => acc + curr, 0);
    const awayTotal = awayScores.reduce((acc, curr) => acc + curr, 0);

    return (
        <div className="period-table" style={{ gridTemplateColumns: '1fr' }}>
            <div className="period-table__row period-table__row--head" style={{ gridTemplateColumns: colTemplate }}>
                <div className="period-table__cell period-table__cell--head period-table__cell--team">Team</div>
                {periods.map(p => (
                    <div key={p} className="period-table__cell period-table__cell--head">
                        {p <= 4 ? p : `OT${p - 4}`}
                    </div>
                ))}
                <div className="period-table__cell period-table__cell--head">T</div>
            </div>

            <div className="period-table__row" style={{ gridTemplateColumns: colTemplate }} data-team={homeTeam.teamTricode}>
                <div className="period-table__cell period-table__cell--team">
                    <span className="period-table__accent" />
                    <TeamIcon teamId={homeTeam.teamId} league={league} />
                    {homeTeam.teamTricode}
                </div>
                {periods.map((_, i) => (
                    <div key={i} className="period-table__cell">
                        {homeScores[i] ?? '—'}
                    </div>
                ))}
                <div className="period-table__cell period-table__cell--total">{homeTotal}</div>
            </div>

            <div className="period-table__row" style={{ gridTemplateColumns: colTemplate }} data-team={awayTeam.teamTricode}>
                <div className="period-table__cell period-table__cell--team">
                    <span className="period-table__accent" />
                    <TeamIcon teamId={awayTeam.teamId} league={league} />
                    {awayTeam.teamTricode}
                </div>
                {periods.map((_, i) => (
                    <div key={i} className="period-table__cell">
                        {awayScores[i] ?? '—'}
                    </div>
                ))}
                <div className="period-table__cell period-table__cell--total">{awayTotal}</div>
            </div>
        </div>
    );
}
