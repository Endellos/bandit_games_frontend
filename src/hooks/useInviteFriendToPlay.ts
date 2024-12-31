import {useMutation} from "@tanstack/react-query";
import {inviteFriendToPlay} from "../services/inviteFriendToPlay.ts";

const useInviteFriendToPlay = (inviterId: string | undefined, inviteeId: string | undefined, gameId: string | undefined) => {

    const { mutate: handleInviteFriend } = useMutation({
        mutationFn: async () => {
            // if (!inviterId || inviteeId || !gameId) throw new Error("Inviter ID, Invitee id or Game ID is missing.");
            await inviteFriendToPlay(inviterId, inviteeId, gameId);
        },
        onSuccess: () => console.log("Invitation was successfully sent"),
        onError: () => console.log("There was an error while trying to be in the lobby"),
    });

    const handleFriendChosenToPlay = () => {
        handleInviteFriend()
    };

    return { handleFriendChosenToPlay: handleFriendChosenToPlay };
};

export default useInviteFriendToPlay;
