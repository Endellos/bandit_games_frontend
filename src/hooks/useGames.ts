import {useQuery} from "@tanstack/react-query";
import {Game} from "../model/Game"; // Adjust the import path as needed
import {fetchGameById, fetchGames} from "../services/backend"; // Adjust the import path as needed

export function useGames() {
    return useQuery<Game[], Error>({
        queryKey: ['games'],
        queryFn: fetchGames, // Fetch all games
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false, // Prevent unnecessary refetches
    });
}

export function useGame(name: string) {
    return useQuery<Game, Error>({
        queryKey: ['game', name],
        queryFn: () => fetchGameById(name),
        enabled: !!name,  // Only run if name is provided
        staleTime: 5 * 60 * 1000, // 5 minutes
        refetchOnWindowFocus: false,
    });
}