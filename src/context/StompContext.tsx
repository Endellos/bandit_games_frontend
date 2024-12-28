import {createContext, ReactNode, useContext} from 'react';
import { useStompClient } from "../hooks/useStompClient.ts";
import useMatchFound from "../hooks/useMatchFound.ts";
import SecurityContext from "./SecurityContext.ts";
import useNotifyInvitee from "../hooks/useNotifyInvitee.ts";

interface StompContextProps {
    matchUrl: string | undefined;
}

const StompContext = createContext<StompContextProps | undefined>(undefined);

export const StompContextProvider = ({ children }: { children: ReactNode }) => {

    const {loggedInUser} = useContext(SecurityContext);
    const { client, isConnected } = useStompClient("ws://localhost:8090/api/wss");

    const matchUrl = useMatchFound(client, isConnected, `/user/${loggedInUser?.userId}/match`);
    useNotifyInvitee(client, isConnected, `/user/${loggedInUser?.userId}/invitation`)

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
