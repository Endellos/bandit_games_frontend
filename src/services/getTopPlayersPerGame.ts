import axios from 'axios';
import {TopPlayersPerGame} from "../model/TopPlayersPerGame.ts";

export const getTopPlayersPerGame = async (): Promise<TopPlayersPerGame[]> => {
    return await axios.get('http://localhost:8090/api/top-players-per-game');
};
