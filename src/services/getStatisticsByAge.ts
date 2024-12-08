import axios from 'axios';
import {PlayerGameStatistic} from "../model/PlayerGameStatistic.ts";

export const getStatisticsByAge = async (age: number): Promise<PlayerGameStatistic[]> => {
    return await axios.get(`http://localhost:8090/api/statistics/age/${age}`);
};
