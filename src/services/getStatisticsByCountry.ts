import axios from 'axios';
import {PlayerGameStatistic} from "../model/PlayerGameStatistic.ts";

export const getStatisticsByCountry = async (country: string): Promise<PlayerGameStatistic[]> => {
    return await axios.get(`http://localhost:8090/api/statistics/country/${country}`);
};
