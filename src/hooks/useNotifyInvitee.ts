import { useEffect, useState } from "react";
import { IMessage } from "@stomp/stompjs";
import { InviteData } from "../model/inviteData.ts";

const useNotifyInvitee = (
    client: any,
    isConnected: boolean,
    topic: string
): [boolean, InviteData, () => void] => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    // Initialize inviteData with default values (empty object or placeholders)
    const [inviteData, setInviteData] = useState<InviteData>({
        roomId: "",
        inviterUsername: "",
        gameName: ""
    });

    const closePopup = () => {
        setIsPopupOpen(false);
        // Reset inviteData to default empty state or keep the last state
        setInviteData({
            roomId: "",
            inviterUsername: "",
            gameName: ""
        });
    };

    useEffect(() => {
        if (!client || !isConnected) return;

        // Subscribe to the topic and update inviteData when a message is received
        client.subscribe(topic, (message: IMessage) => {
            const invitationInfo = JSON.parse(message.body);

            // Update inviteData with the incoming invitation data
            setInviteData({
                roomId: invitationInfo.roomId,
                inviterUsername: invitationInfo.inviterUsername,
                gameName: invitationInfo.gameName,
            });
            setIsPopupOpen(true);
        });

    }, [client, isConnected, topic]);

    return [isPopupOpen, inviteData, closePopup];
};

export default useNotifyInvitee;
