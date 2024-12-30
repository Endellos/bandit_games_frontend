// import {createContext, ReactNode, useContext} from 'react';
// import { useStompClient } from "../hooks/useStompClient.ts";
// import useMatchFound from "../hooks/useMatchFound.ts";
// import SecurityContext from "./SecurityContext.ts";
// import useNotifyInvitee from "../hooks/useNotifyInvitee.ts";
//
// interface StompContextProps {
//     matchUrl: string | undefined;
// }
//
// const StompContext = createContext<StompContextProps | undefined>(undefined);
//
// export const StompContextProvider = ({ children }: { children: ReactNode }) => {
//
//     const {loggedInUser} = useContext(SecurityContext);
//     const { client, isConnected } = useStompClient("ws://localhost:8090/api/wss");
//     const matchUrl = useMatchFound(client, isConnected, `/user/${loggedInUser?.userId}/match`);
//     const [isPopupOpen, inviteData, closePopup] = useNotifyInvitee(client, isConnected, `/user/${loggedInUser?.userId}/invitation`);
//
//     return (
//         <StompContext.Provider
//             value={{
//                 matchUrl
//             }}
//         >
//             {children}
//         </StompContext.Provider>
//     );
// };














import { createContext, ReactNode, useContext } from 'react';
import { useStompClient } from "../hooks/useStompClient.ts";
import useMatchFound from "../hooks/useMatchFound.ts";
import SecurityContext from "./SecurityContext.ts";
import useNotifyInvitee from "../hooks/useNotifyInvitee.ts";
import { InviteData } from "../model/inviteData.ts";

// Define the interface for the context value
interface StompContextProps {
    matchUrl: string | undefined;
    isPopupOpen: boolean;
    inviteData: InviteData | null;
    closePopup: () => void;
}

const StompContext = createContext<StompContextProps | undefined>(undefined);

export const StompContextProvider = ({ children }: { children: ReactNode }) => {
    const { loggedInUser } = useContext(SecurityContext);
    const { client, isConnected } = useStompClient("ws://localhost:8090/api/wss");

    // Use the custom hook to get match URL
    const matchUrl = useMatchFound(client, isConnected, `/user/${loggedInUser?.userId}/match`);

    // Use the custom hook to subscribe to invitations and manage the popup state
    const [isPopupOpen, inviteData, closePopup] = useNotifyInvitee(client, isConnected, `/user/${loggedInUser?.userId}/invitation`);
    if(inviteData) {
        console.log("invite data" + inviteData);
    }

    return (
        <StompContext.Provider value={{ matchUrl, isPopupOpen, inviteData, closePopup }}>
            {children}
        </StompContext.Provider>
    );
};

export const useStompContext = () => {
    const context = useContext(StompContext);
    if (!context) {
        throw new Error('useStompContext must be used within a StompContextProvider');
    }
    return context;
};
