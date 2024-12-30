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
// import {useContext} from "react";
// import SecurityContext from "../../context/SecurityContext.ts";
//
// const InvitationToPlayGamePopUp: React.FC = () => {
//
//     const { isPopupOpen, inviteData, closePopup } = useStompContext();
//     const {loggedInUser} = useContext(SecurityContext);
//     const { roomId, inviterUsername, gameName } = inviteData;
//
//     // Unconditionally call the hooks here
//     const { mutate: acceptInvite } = useAcceptFriendInvitation(roomId, loggedInUser?.userId || "");
//     const { mutate: declineInvite } = useDeclineFriendInvitation(roomId, loggedInUser?.userId || "");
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

const InvitationToPlayGamePopUp: React.FC = () => {
    const { isPopupOpen, inviteData, closePopup } = useStompContext();
    const { loggedInUser } = useContext(SecurityContext);

    // Guard against missing inviteData or loggedInUser
    const [roomId, setRoomId] = useState<string>("");
    const [inviterUsername, setInviterUsername] = useState<string>("");
    const [gameName, setGameName] = useState<string>("");

    // Only call the hooks if the inviteData is set
    useEffect(() => {
        if (inviteData) {
            const { roomId, inviterUsername, gameName } = inviteData;
            setRoomId(roomId);
            setInviterUsername(inviterUsername);
            setGameName(gameName);
        }
    }, [inviteData]);

    // Call mutation hooks only if roomId is not empty
    const { mutate: acceptInvite } = useAcceptFriendInvitation(roomId, loggedInUser?.userId || "");
    const { mutate: declineInvite } = useDeclineFriendInvitation(roomId, loggedInUser?.userId || "");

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
