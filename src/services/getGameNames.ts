import axios from 'axios';

export const getAllGameNames = async (): Promise<string[]> => {
    const { data } = await axios.get(`http://localhost:8090/api/store/all-games`);
    return data.map((game: { name: string }) => game.name);
};
