import {useMutation} from "@tanstack/react-query";
import {inviteFriendToPlay} from "../services/inviteFriendToPlay.ts";
import {useState} from "react";

const useInviteFriendToPlay = (inviterId: string | undefined, inviteeId: string | undefined, gameId: string | undefined) => {

    const [roomId, setRoomId] = useState("");
    const { mutate: handleInviteFriend } = useMutation({
        mutationFn: async () => {
            const response = await inviteFriendToPlay(inviterId, inviteeId, gameId);
            setRoomId(response);
        },
        onSuccess: () => console.log("Invitation was successfully sent"),
        onError: () => console.log("There was an error while trying to be in the lobby"),
    });

    const handleFriendChosenToPlay = () => {
        handleInviteFriend()
    };

    return { handleFriendChosenToPlay: handleFriendChosenToPlay,  roomId: roomId};
};

export default useInviteFriendToPlay;
