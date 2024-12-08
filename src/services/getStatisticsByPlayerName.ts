import axios from 'axios';
import {PlayerGameStatistic} from "../model/PlayerGameStatistic.ts";

export const getStatisticsByPlayerName = async (playerName: string): Promise<PlayerGameStatistic[]> => {
    return await axios.get(`http://localhost:8090/api/statistics/playerName/${playerName}`);
};
