import { createContext, useContext, ReactNode, useEffect } from 'react';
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


    useEffect(() => {
        if (matchUrl) {
            const timer = setTimeout(() => {
                window.location.assign("http://localhost:5174");
            }, 4000); // 2000ms = 2 seconds delay

            return () => clearTimeout(timer);
        }
    }, [matchUrl]);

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
