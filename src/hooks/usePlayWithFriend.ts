// import { useState, useContext } from "react";
// import { useMutation} from "@tanstack/react-query";
// import SecurityContext from "../context/SecurityContext.ts";
// import { sendPlayerToLobby } from "../services/sendPlayerToLobby.ts";
//
// const usePlayWithFriend = (gameId: string | undefined) => {
//     const { loggedInUser } = useContext(SecurityContext);
//     const [showPlayWithFriendPopup, setShowPlatyWithFriendPopup] = useState(false);
//
//
//     const { mutate: handlePlayWithFriendClick } = useMutation({
//         mutationFn: async () => {
//             if (!loggedInUser?.userId || !gameId) throw new Error("User ID or Game ID is missing.");
//             return sendPlayerToLobby(loggedInUser?.userId, gameId);
//         },
//         onSuccess: () => setShowPlatyWithFriendPopup(true),
//         onError: () => console.log("There was an error while trying to be in the lobby"),
//     });
//
//     // return { handlePlayNow: handlePlayNow, showPopup: showPlayWithFriendPopup, setShowPlatyWithFriendPopup };
// };
//
// export default usePlayWithFriend;
