import axios from "axios";
import {Game} from "../model/Game.ts";


const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL

export async function fetchGameById(id: string): Promise<Game> {
    try{
        const response = await axios.get<Game>(`${BACKEND_CORE_URL}/games/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching game with ID ${id}`, error);
        throw error;
    }
}
