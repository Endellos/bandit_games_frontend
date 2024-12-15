import axios from 'axios';
import {TopPlayersPerGame} from "../model/TopPlayersPerGame.ts";

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL


export const getTopPlayersPerGame = async (): Promise<TopPlayersPerGame[]> => {
    return await axios.get(`${BACKEND_CORE_URL}/top-players-per-game`);
};
