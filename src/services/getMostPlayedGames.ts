import axios from 'axios';
import {MostPlayedGames} from "../model/MostPlayedGames.ts";

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL

export const getMostPlayedGames = async (): Promise<MostPlayedGames[]> => {
    return await axios.get(`${BACKEND_CORE_URL}/most-played-games`);
};
