import axios from 'axios';
import {PlayerGameStatistic} from "../model/PlayerGameStatistic.ts";

export const getStatisticsByGameName = async (gameName: string): Promise<PlayerGameStatistic[]> => {
    return await axios.get(`http://localhost:8090/api/statistics/gameName/${gameName}`);
};
