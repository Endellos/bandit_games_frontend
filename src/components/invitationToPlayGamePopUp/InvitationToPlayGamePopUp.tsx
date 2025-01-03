// import {
//     Dialog,
//     DialogActions,
//     DialogTitle,
//     Button,
//     Box,
// } from "@mui/material";
// import { useAcceptFriendInvitation } from "../../hooks/useAcceptFriendInvitation.ts";
// import { useDeclineFriendInvitation } from "../../hooks/useDeclineFriendInvitation.ts";
// import { useStompContext } from "../../context/StompContext.tsx";
// import { useContext, useEffect, useState } from "react";
// import SecurityContext from "../../context/SecurityContext.ts";
// import useInvitationDeclined from "../../hooks/useInvitationDeclined.ts";
//
// const InvitationToPlayGamePopUp: React.FC = () => {
//     const { isPopupOpen, inviteData, closePopup } = useStompContext();
//     const { loggedInUser } = useContext(SecurityContext);
//
//     // Guard against missing inviteData or loggedInUser
//     const [roomId, setRoomId] = useState<string>("");
//     const [inviterUsername, setInviterUsername] = useState<string>("");
//     const [gameName, setGameName] = useState<string>("");
//     const { client, isConnected } = useStompContext();
//
//     // Only call the hooks if the inviteData is set
//     useEffect(() => {
//         if (inviteData) {
//             const { roomId, inviterUsername, gameName } = inviteData;
//             setRoomId(roomId);
//             setInviterUsername(inviterUsername);
//             setGameName(gameName);
//         }
//     }, [inviteData]);
//
//     const handleInvitationDeclined = () => {
//         setWaitingMessage(`${selectedUserName} declined invitation.`);
//     };
//
//     const { mutate: acceptInvite } = useAcceptFriendInvitation(roomId, loggedInUser?.userId || "");
//     const { mutate: declineInvite } = useDeclineFriendInvitation(roomId, loggedInUser?.userId || "");
//     useInvitationDeclined(client, isConnected,`/user/${loggedInUser?.userId}/invitation-declined`, handleInvitationDeclined )
//
//     const handleAccept = () => {
//         acceptInvite();
//         closePopup();
//     };
//
//     const handleDecline = () => {
//         declineInvite();
//         closePopup();
//     };
//
//     return (
//         <Dialog
//             open={isPopupOpen}
//             onClose={closePopup}
//             aria-labelledby="waiting-lobby-title"
//             maxWidth="xs"
//             fullWidth
//         >
//             <Box display="flex" flexDirection="column" alignItems="center" p={2}>
//                 <DialogTitle
//                     id="waiting-lobby-title"
//                     align="center"
//                     sx={{ fontWeight: "bold" }}
//                 >
//                     {`${inviterUsername} invited you to play ${gameName}`}
//                 </DialogTitle>
//             </Box>
//             <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
//                 <Button
//                     onClick={handleAccept}
//                     variant="contained"
//                     color="secondary"
//                     sx={{
//                         textTransform: "none",
//                         fontWeight: "bold",
//                         px: 3,
//                         boxShadow: "none",
//                         ":hover": { backgroundColor: "secondary.dark" },
//                     }}
//                 >
//                     Accept
//                 </Button>
//
//                 <Button
//                     onClick={handleDecline}
//                     variant="contained"
//                     color="secondary"
//                     sx={{
//                         textTransform: "none",
//                         fontWeight: "bold",
//                         px: 3,
//                         boxShadow: "none",
//                         ":hover": { backgroundColor: "secondary.dark" },
//                     }}
//                 >
//                     Decline
//                 </Button>
//             </DialogActions>
//         </Dialog>
//     );
// };
//
// export default InvitationToPlayGamePopUp;

















import {
    Dialog,
    DialogActions,
    DialogTitle,
    Button,
    Box,
} from "@mui/material";
import { useAcceptFriendInvitation } from "../../hooks/useAcceptFriendInvitation.ts";
import { useDeclineFriendInvitation } from "../../hooks/useDeclineFriendInvitation.ts";
import { useStompContext } from "../../context/StompContext.tsx";
import { useContext, useEffect, useState } from "react";
import SecurityContext from "../../context/SecurityContext.ts";
import useInvitationDeclined from "../../hooks/useInvitationDeclined.ts";

const InvitationToPlayGamePopUp: React.FC = () => {
    const { isPopupOpen, inviteData, closePopup } = useStompContext();
    const { loggedInUser } = useContext(SecurityContext);

    // Guard against missing inviteData or loggedInUser
    const [roomId, setRoomId] = useState<string>("");
    const [inviterUsername, setInviterUsername] = useState<string>("");
    const [gameName, setGameName] = useState<string>("");
    const { client, isConnected } = useStompContext();

    // State to show when invitation is declined
    const [waitingMessage, setWaitingMessage] = useState<string>("");

    // Only call the hooks if the inviteData is set
    useEffect(() => {
        if (inviteData) {
            const { roomId, inviterUsername, gameName } = inviteData;
            setRoomId(roomId);
            setInviterUsername(inviterUsername);
            setGameName(gameName);
        }
    }, [inviteData]);

    const handleInvitationDeclined = () => {
        // Set the message when the invitation is declined
        setWaitingMessage(`${inviterUsername} canceled the invitation.`);
    };

    const { mutate: acceptInvite } = useAcceptFriendInvitation(roomId, loggedInUser?.userId || "");
    const { mutate: declineInvite } = useDeclineFriendInvitation(roomId, loggedInUser?.userId || "");

    useInvitationDeclined(client, isConnected, `/user/${loggedInUser?.userId}/invitation-declined`, handleInvitationDeclined);

    const handleAccept = () => {
        acceptInvite();
        closePopup();
    };

    const handleDecline = () => {
        declineInvite();
        closePopup();
    };

    return (
        <Dialog
            open={isPopupOpen}
            onClose={closePopup}
            aria-labelledby="waiting-lobby-title"
            maxWidth="xs"
            fullWidth
        >
            <Box display="flex" flexDirection="column" alignItems="center" p={2}>
                <DialogTitle
                    id="waiting-lobby-title"
                    align="center"
                    sx={{ fontWeight: "bold" }}
                >
                    {`${inviterUsername} invited you to play ${gameName}`}
                </DialogTitle>

                {/* Conditionally render waiting message if invitation is declined */}
                {waitingMessage && (
                    <Box mt={2} color="error.main" textAlign="center">
                        <p>{waitingMessage}</p>
                    </Box>
                )}
            </Box>
            <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
                <Button
                    onClick={handleAccept}
                    variant="contained"
                    color="secondary"
                    sx={{
                        textTransform: "none",
                        fontWeight: "bold",
                        px: 3,
                        boxShadow: "none",
                        ":hover": { backgroundColor: "secondary.dark" },
                    }}
                >
                    Accept
                </Button>

                <Button
                    onClick={handleDecline}
                    variant="contained"
                    color="secondary"
                    sx={{
                        textTransform: "none",
                        fontWeight: "bold",
                        px: 3,
                        boxShadow: "none",
                        ":hover": { backgroundColor: "secondary.dark" },
                    }}
                >
                    Decline
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default InvitationToPlayGamePopUp;
