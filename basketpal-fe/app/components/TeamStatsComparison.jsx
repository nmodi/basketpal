export default function TeamStatsComparison({
    leftTeam,
    rightTeam,
    leftTeamStats = leftTeam.statistics,
    rightTeamStats = rightTeam.statistics,
}) {
    const statRows = [
        {
            title: 'Offensive Rebounds',
            statKeys: ['reboundsOffensive'],
            statFunction: s => ({ formatted: s.reboundsOffensive, value: s.reboundsOffensive }),
        },
        {
            title: 'Rebounds',
            statKeys: ['reboundsTotal'],
            statFunction: s => ({ formatted: s.reboundsTotal, value: s.reboundsTotal }),
        },
        {
            title: 'Assists',
            statKeys: ['assists'],
            statFunction: s => ({ formatted: s.assists, value: s.assists }),
        },
        {
            title: 'Blocks',
            statKeys: ['blocks'],
            statFunction: s => ({ formatted: s.blocks, value: s.blocks }),
        },
        {
            title: 'Steals',
            statKeys: ['steals'],
            statFunction: s => ({ formatted: s.steals, value: s.steals }),
        },
        {
            title: 'Turnovers',
            statKeys: ['turnovers'],
            isPositiveStat: false,
            statFunction: s => ({ formatted: s.turnovers, value: s.turnovers }),
        },
        {
            title: 'Shooting',
            statKeys: ['fieldGoalsMade', 'fieldGoalsAttempted'],
            statFunction: s => {
                const pct = ((s.fieldGoalsMade / s.fieldGoalsAttempted) * 100).toFixed(1);
                return { formatted: `${s.fieldGoalsMade}/${s.fieldGoalsAttempted} (${pct}%)`, value: parseFloat(pct) };
            },
        },
        {
            title: 'Free Throws',
            statKeys: ['freeThrowsMade', 'freeThrowsAttempted'],
            statFunction: s => {
                const pct = ((s.freeThrowsMade / s.freeThrowsAttempted) * 100).toFixed(1);
                return { formatted: `${s.freeThrowsMade}/${s.freeThrowsAttempted} (${pct}%)`, value: parseFloat(pct) };
            },
        },
        {
            title: '3PT Shooting',
            statKeys: ['threePointersMade', 'threePointersAttempted'],
            statFunction: s => {
                const pct = ((s.threePointersMade / s.threePointersAttempted) * 100).toFixed(1);
                return { formatted: `${s.threePointersMade}/${s.threePointersAttempted} (${pct}%)`, value: parseFloat(pct) };
            },
        },
        {
            title: 'Bench Points',
            statKeys: ['benchPoints'],
            statFunction: s => ({ formatted: s.benchPoints, value: s.benchPoints }),
        },
        {
            title: 'Biggest Lead',
            statKeys: ['biggestLead'],
            statFunction: s => ({ formatted: s.biggestLead, value: s.biggestLead }),
        },
        {
            title: 'Points in Paint',
            statKeys: ['pointsInThePaint'],
            statFunction: s => ({ formatted: s.pointsInThePaint, value: s.pointsInThePaint }),
        },
        {
            title: 'Fast Break Pts',
            statKeys: ['fastBreakPointsMade'],
            statFunction: s => ({ formatted: s.fastBreakPointsMade, value: s.fastBreakPointsMade }),
        },
    ];

    const filtered = statRows.filter(row =>
        row.statKeys.every(k => Object.prototype.hasOwnProperty.call(leftTeamStats, k) && Object.prototype.hasOwnProperty.call(rightTeamStats, k))
    );

    return (
        <div style={{ width: '100%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px 1fr', gap: 'var(--sp-4)', padding: 'var(--sp-3) var(--sp-3) var(--sp-4)', borderBottom: '2px solid var(--line-strong)' }}>
                <div data-team={leftTeam.teamTricode} style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 'var(--sp-2)' }}>
                    <img
                        src={`https://cdn.nba.com/logos/nba/${leftTeam.teamId}/primary/L/logo.svg`}
                        alt={leftTeam.teamTricode}
                        style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                    />
                    <span style={{ fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: 'var(--tr-caps)', fontSize: 'var(--fs-sm)', fontWeight: 600 }}>
                        {leftTeam.teamTricode}
                    </span>
                </div>
                <div style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', textTransform: 'uppercase', letterSpacing: 'var(--tr-caps)', color: 'var(--fg-dim)', alignSelf: 'center' }}>
                    STAT
                </div>
                <div data-team={rightTeam.teamTricode} style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: 'var(--sp-2)' }}>
                    <img
                        src={`https://cdn.nba.com/logos/nba/${rightTeam.teamId}/primary/L/logo.svg`}
                        alt={rightTeam.teamTricode}
                        style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                    />
                    <span style={{ fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: 'var(--tr-caps)', fontSize: 'var(--fs-sm)', fontWeight: 600 }}>
                        {rightTeam.teamTricode}
                    </span>
                </div>
            </div>

            {filtered.map((row, i) => (
                <StatRow
                    key={i}
                    title={row.title}
                    leftStat={row.statFunction(leftTeamStats)}
                    rightStat={row.statFunction(rightTeamStats)}
                    isPositiveStat={row.isPositiveStat ?? true}
                    leftTeamTricode={leftTeam.teamTricode}
                    rightTeamTricode={rightTeam.teamTricode}
                />
            ))}
        </div>
    );
}

function StatRow({ title, leftStat, rightStat, isPositiveStat, leftTeamTricode, rightTeamTricode }) {
    const leftBetter = isPositiveStat ? leftStat.value > rightStat.value : leftStat.value < rightStat.value;
    const rightBetter = isPositiveStat ? rightStat.value > leftStat.value : rightStat.value < leftStat.value;

    const maxVal = Math.max(leftStat.value || 0, rightStat.value || 0);
    const leftPct = maxVal > 0 ? (leftStat.value / maxVal) * 100 : 50;
    const rightPct = maxVal > 0 ? (rightStat.value / maxVal) * 100 : 50;

    return (
        <div className="stat-row">
            <div className={`stat-row__val stat-row__val--left${leftBetter ? ' stat-row__val--lead' : ''}`} data-team={leftTeamTricode}>
                <div className="stat-row__bar stat-row__bar--left">
                    <div className="stat-row__bar-fill" style={{ width: `${leftPct}%` }} />
                </div>
                <span>{leftStat.formatted}</span>
            </div>
            <div className="stat-row__label">{title}</div>
            <div className={`stat-row__val stat-row__val--right${rightBetter ? ' stat-row__val--lead' : ''}`} data-team={rightTeamTricode}>
                <span>{rightStat.formatted}</span>
                <div className="stat-row__bar stat-row__bar--right">
                    <div className="stat-row__bar-fill" style={{ width: `${rightPct}%` }} />
                </div>
            </div>
        </div>
    );
}
