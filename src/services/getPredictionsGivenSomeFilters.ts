import axios from 'axios';
import {GamePlayerPrediction} from "../model/GamePlayerPrediction.ts";

export const getPredictionsGivenSomeFilters = async (params: Record<string, string>): Promise<GamePlayerPrediction[]> => {
    const queryParams = new URLSearchParams(params).toString();
    const response = await axios.get(`http://localhost:8090/api/predictions?${queryParams}`);
    return response.data;
};
