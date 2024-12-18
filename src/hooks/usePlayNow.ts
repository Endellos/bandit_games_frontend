import { useState, useCallback, useContext, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { jwtDecode } from "jwt-decode";
import SecurityContext from "../context/SecurityContext.ts";
import { sendPlayerToLobby } from "../services/sendPlayerToLobby.ts";
import { getGameId } from "../services/getGameId.ts";

interface DecodedToken {
    sub: string;
}

const usePlayNow = (navigate: (path: string) => void) => {
    const { login, loggedInUser } = useContext(SecurityContext);
    const [showPopup, setShowPopup] = useState(false); // Popup visibility state
    const authToken = localStorage.getItem("authToken");

    const userId = authToken ? jwtDecode<DecodedToken>(authToken)?.sub : null;

    const { isError, data: gameId } = useQuery({
        queryKey: ["gameId", "Battleship"],
        queryFn: () => getGameId("Battleship"),
        enabled: !!userId,
    });

    if (isError) console.log("GameId could not be found");

    const { mutate: handlePlayNowClick } = useMutation({
        mutationFn: async () => {
            if (!userId || !gameId) throw new Error("User ID or Game ID is missing.");
            return sendPlayerToLobby(userId, gameId);
        },
        onSuccess: () => setShowPopup(true),
        onError: () => console.log("There was an error while trying to be in the lobby"),
    });

    const hasRole = useCallback(
        (role: string) => loggedInUser?.roles.includes(role),
        [loggedInUser]
    );

    useEffect(() => {
        if (loggedInUser && !localStorage.getItem("alreadyRedirected")) {
            localStorage.setItem("alreadyRedirected", "yes");
            if (hasRole("normal-player")) navigate("/profile");
            else if (hasRole("admin")) navigate("/statistics");
        }
    }, [loggedInUser, navigate, hasRole]);

    const handleLogin = () => {
        if (authToken || loggedInUser) {
            handlePlayNowClick();
        } else {
            login();
        }
    };

    return { handleLogin, showPopup, setShowPopup, gameId };
};

export default usePlayNow;
