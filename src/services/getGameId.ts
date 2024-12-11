import axios from 'axios';

export const getGameId = async (gameName: string): Promise<string> => {
    const { data } = await axios.get(`http://localhost:8090/api/store/single-games/${gameName}`);
    return data.id;
};