// import React from "react";
// import {
//     Dialog,
//     DialogActions,
//     DialogTitle,
//     Button,
//     Box,
// } from "@mui/material";
// import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
// import {useAcceptFriendInvitation} from "../../hooks/useAcceptFriendInvitation.ts";
// import {useDeclineFriendInvitation} from "../../hooks/useDeclineFriendInvitation.ts";
//
// interface WaitingInLobbyPopUpProps {
//     open: boolean;
//     onClose: () => void;
//     roomId: string;
//     playerId: string;
//     inviterUsername: string;
//     gameName: string;
// }
//
// const InvitationToPlayGamePopUp: React.FC<WaitingInLobbyPopUpProps> = ({
//                                                                            open,
//                                                                            onClose,
//                                                                            roomId,
//                                                                            playerId,
//                                                                            inviterUsername,
//                                                                            gameName,
//                                                                        }) => {
//     const { mutate: acceptInvite } = useAcceptFriendInvitation(roomId, playerId);
//     const { mutate: declineInvite } = useDeclineFriendInvitation(roomId, playerId);
//
//     const handleAccept = () => {
//         acceptInvite();
//         onClose();
//     };
//
//     const handleDecline = () => {
//         declineInvite();
//         onClose();
//     };
//
//     return (
//         <Dialog
//             open={open}
//             onClose={onClose}
//             aria-labelledby="waiting-lobby-title"
//             maxWidth="xs"
//             fullWidth
//         >
//             <Box display="flex" flexDirection="column" alignItems="center" p={2}>
//                 <HourglassEmptyIcon sx={{ fontSize: 60, color: "primary.main", mb: 1 }} />
//                 <DialogTitle
//                     id="waiting-lobby-title"
//                     align="center"
//                     sx={{ fontWeight: "bold" }}
//                 >
//                     {`Player ${inviterUsername} invited you to play ${gameName}`}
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
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import { useAcceptFriendInvitation } from "../../hooks/useAcceptFriendInvitation.ts";
import { useDeclineFriendInvitation } from "../../hooks/useDeclineFriendInvitation.ts";
import {useStompContext} from "../../context/StompContext.tsx";

const InvitationToPlayGamePopUp: React.FC = () => {

    const { isPopupOpen, inviteData, closePopup } = useStompContext();

    if (!inviteData) return null;

    const { roomId, playerId, inviterUsername, gameName } = inviteData;

    const { mutate: acceptInvite } = useAcceptFriendInvitation(roomId, playerId);
    const { mutate: declineInvite } = useDeclineFriendInvitation(roomId, playerId);

    const handleAccept = () => {
        acceptInvite();
        closePopup(); // Close the popup after accepting
    };

    const handleDecline = () => {
        declineInvite();
        closePopup(); // Close the popup after declining
    };

    return (
        <Dialog
            open={isPopupOpen} // Control the popup visibility with isPopupOpen from context
            onClose={closePopup} // Close the popup when the user clicks outside
            aria-labelledby="waiting-lobby-title"
            maxWidth="xs"
            fullWidth
        >
            <Box display="flex" flexDirection="column" alignItems="center" p={2}>
                <HourglassEmptyIcon sx={{ fontSize: 60, color: "primary.main", mb: 1 }} />
                <DialogTitle
                    id="waiting-lobby-title"
                    align="center"
                    sx={{ fontWeight: "bold" }}
                >
                    {`Player ${inviterUsername} invited you to play ${gameName}`}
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
