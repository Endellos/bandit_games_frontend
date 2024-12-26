import {createContext, ReactNode, useContext} from 'react';
import { useStompClient } from "../hooks/useStompClient.ts";
import useMatchFound from "../hooks/useMatchFound.ts";
import SecurityContext from "./SecurityContext.ts";

interface StompContextProps {
    matchUrl: string | undefined;
}

// Create a context for the WebSocket data
const StompContext = createContext<StompContextProps | undefined>(undefined);

export const StompContextProvider = ({ children }: { children: ReactNode }) => {

    const {loggedInUser} = useContext(SecurityContext);
    const { client, isConnected } = useStompClient("ws://localhost:8090/api/ws");

    const matchUrl = useMatchFound(client, isConnected, `/user/${loggedInUser?.userId}/match`);


    // useEffect(() => {
    //     if (matchUrl) {
    //         const timer = setTimeout(() => {
    //             window.location.assign("http://localhost:5174");
    //         }, 4000);
    //
    //         return () => clearTimeout(timer);
    //     }
    // }, [matchUrl]);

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
