import axios from 'axios';
import {GamePlayerPrediction} from "../model/GamePlayerPrediction.ts";

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL


export const getPredictionsGivenSomeFilters = async (params: Record<string, string>): Promise<GamePlayerPrediction[]> => {
    const queryParams = new URLSearchParams(params).toString();
    const response = await axios.get(`${BACKEND_CORE_URL}/predictions?${queryParams}`);
    return response.data;
};
