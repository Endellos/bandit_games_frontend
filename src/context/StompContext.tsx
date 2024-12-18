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

export const StompContextProvider = ({ children }: { children: ReactNode }) => {
    const token = localStorage.getItem("authToken"); // Get token from localStorage


    const userId = token ? jwtDecode<DecodedToken>(token)?.sub : null;

    // Use Stomp client hook
    const { client, isConnected } = useStompClient("ws://localhost:8090/api/ws", token);

    // Use the hook to subscribe to the match found topic
    const matchUrl = useMatchFound(client, isConnected, `/user/${userId}/match`);

    const navigate = useNavigate();

    useEffect(() => {
        if (matchUrl) {
            window.location.assign("http://localhost:5174");
        }
    }, [matchUrl, navigate]);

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
