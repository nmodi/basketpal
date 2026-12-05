import { League } from '../../util/league';

const PlayerImage = ({ playerId, league }) => {
    const src = league === League.NBA
        ? `https://ak-static.cms.nba.com/wp-content/uploads/headshots/nba/latest/260x190/${playerId}.png`
        : `https://cdn.wnba.com/headshots/wnba/latest/260x190/${playerId}.png`;

    return (
        <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    );
};

export default PlayerImage;
