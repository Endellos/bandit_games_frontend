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
    const token = localStorage.getItem("authToken");


    const userId = token ? jwtDecode<DecodedToken>(token)?.sub : null;

    const { client, isConnected } = useStompClient("ws://localhost:8090/api/ws", token);

    const matchUrl = useMatchFound(client, isConnected, `/user/${userId}/match`);


    useEffect(() => {
        if (matchUrl) {
            const timer = setTimeout(() => {
                window.location.assign("http://localhost:5174");
            }, 4000);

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

export const useStompContext = () => {
    const context = useContext(StompContext);
    if (!context) {
        throw new Error("useGameContext must be used within a GameProvider");
    }
    return context;
};
