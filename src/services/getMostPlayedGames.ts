import axios from 'axios';
import {MostPlayedGames} from "../model/MostPlayedGames.ts";

export const getMostPlayedGames = async (): Promise<MostPlayedGames[]> => {
    return await axios.get('http://localhost:8090/api/most-played-games');
};
