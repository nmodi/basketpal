import Microtron from '../components/Microtron';
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import axios from "../util/axios";
import dayjs from 'dayjs';

export const meta = () => [
    { title: 'Basketpal' },
    { name: 'description', content: 'Live NBA game tracker' },
];

export const loader = async () => {
    const response = await axios.get("/games/upcoming");
    return json(response.data);
};

function formatDateLabel(dateStr) {
    const d = dayjs(dateStr);
    const today = dayjs().startOf('day');
    const diff = d.startOf('day').diff(today, 'day');
    if (diff === 0) return 'TODAY';
    if (diff === 1) return 'TOMORROW';
    return d.format('dddd, MMM D').toUpperCase();
}

export default function Index() {
    const data = useLoaderData();

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', minHeight: '100vh', background: 'var(--bg)', paddingBottom: 'var(--sp-8)' }}>
            {data.map(({ gameDate, games }) => (
                <div key={gameDate} style={{ width: '100%', maxWidth: '480px', marginTop: 'var(--sp-7)' }}>
                    <div className="caps" style={{ padding: '0 var(--sp-2)', marginBottom: 'var(--sp-3)' }}>
                        {formatDateLabel(gameDate)}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
                        {games.map(g => (
                            <Microtron key={g.gameId} game={g} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
