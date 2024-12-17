import axios from 'axios';
import {PlayerGameStatistic} from "../model/PlayerGameStatistic.ts";

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL

export const getStatisticsByCountry = async (country: string): Promise<PlayerGameStatistic[]> => {
    return await axios.get(`${BACKEND_CORE_URL}/statistics/country/${country}`);
};
