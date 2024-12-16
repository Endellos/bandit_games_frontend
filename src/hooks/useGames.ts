import {useMutation, useQuery} from "@tanstack/react-query";
import Game from "../model/Game"; // Adjust the import path as needed
import {fetchGameById, fetchGames, uploadGameMetadata} from "../services/backend";
import {useQueryClient} from "react-query";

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

export function useUploadGame() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: uploadGameMetadata, // Backend function for POST request
        onSuccess: () => {
            // Invalidate the 'games' query to refetch the updated game list
            queryClient.invalidateQueries({queryKey: ["games"]});
        },
        onError: (error) => {
            console.error("Error uploading game:", error);
        },
    });
}