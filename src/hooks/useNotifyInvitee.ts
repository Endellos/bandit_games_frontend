import { useEffect, useState } from "react";
import { IMessage } from "@stomp/stompjs";

interface InviteData {
    roomId: string;
    playerId: string;
    inviterUsername: string;
    gameName: string;
}

const useNotifyInvitee = (
    client: any,
    isConnected: boolean,
    topic: string
): [boolean, InviteData | null, () => void] => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [inviteData, setInviteData] = useState<InviteData | null>(null);

    const closePopup = () => {
        setIsPopupOpen(false);
        setInviteData(null);
    };

    useEffect(() => {
        if (!client || !isConnected) return;

        client.subscribe(topic, (message: IMessage) => {
            const invitationInfo = JSON.parse(message.body);
            
            setInviteData({
                roomId: invitationInfo.roomId,
                playerId: invitationInfo.playerId,
                inviterUsername: invitationInfo.inviterUsername,
                gameName: invitationInfo.gameName,
            });
            setIsPopupOpen(true);
        });
        
    }, [client, isConnected, topic]);

    return [isPopupOpen, inviteData, closePopup];
};

export default useNotifyInvitee;
