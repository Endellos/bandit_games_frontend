import { createContext, useContext, ReactNode, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate from react-router-dom
import { useStompClient } from "../hooks/useStompClient.ts";
import useMatchFound from "../hooks/useMatchFound.ts";
import { jwtDecode } from "jwt-decode";

interface StompContextProps {
    matchUrl: string | undefined;
}

interface DecodedToken {
    sub: string;
}

// Create a context for the WebSocket data
const StompContext = createContext<StompContextProps | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
    const token = localStorage.getItem("authToken"); // Get token from localStorage

    if (!token) {
        throw new Error("Token is missing from localStorage.");
    }

    const userId = token ? jwtDecode<DecodedToken>(token)?.sub : null;

    // Use Stomp client hook
    const { client, isConnected } = useStompClient("ws://localhost:8080/ws", token);

    // Use the hook to subscribe to the match found topic
    const [matchUrl] = useMatchFound(client, isConnected, `/user/${userId}/match`);

    const navigate = useNavigate(); // Initialize navigate from react-router-dom

    useEffect(() => {
        if (matchUrl) {
            // If matchUrl has a value, redirect the player to the match URL
            navigate(matchUrl); // Use navigate to redirect
        }
    }, [matchUrl, navigate]); // Dependency on matchUrl and navigate to trigger effect when matchUrl changes

    return (
        <StompContext.Provider
            value={{
                matchUrl
            }}
        >
            {children}
        </StompContext.Provider>
    );
};

// Custom hook to access the context
export const useStompContext = () => {
    const context = useContext(StompContext);
    if (!context) {
        throw new Error("useGameContext must be used within a GameProvider");
    }
    return context;
};
