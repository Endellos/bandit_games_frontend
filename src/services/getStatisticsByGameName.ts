import axios from 'axios';
import {PlayerGameStatistic} from "../model/PlayerGameStatistic.ts";

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL


export const getStatisticsByGameName = async (gameName: string): Promise<PlayerGameStatistic[]> => {
    return await axios.get(`${BACKEND_CORE_URL}/statistics/gameName/${gameName}`);
};
