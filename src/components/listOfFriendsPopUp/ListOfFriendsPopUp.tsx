// import React, { useState } from "react";
// import {
//     Dialog,
//     DialogActions,
//     DialogContent,
//     DialogTitle,
//     Typography,
//     Button,
//     List,
//     ListItem,
//     ListItemText,
//     ListItemButton,
// } from "@mui/material";
//
// interface Friend {
//     username: string;
// }
//
// interface ListOfFriendsPopUpProps {
//     open: boolean;
//     onClose: () => void;
//     friends: Friend[];
// }
//
// const ListOfFriendsPopUp: React.FC<ListOfFriendsPopUpProps> = ({ open, onClose, friends }) => {
//     const [selectedFriend, setSelectedFriend] = useState<string | null>(null);
//     const [waitingMessage, setWaitingMessage] = useState<string | null>(null);
//
//     const handleSelect = () => {
//         if (selectedFriend) {
//             setWaitingMessage(`Waiting for ${selectedFriend} to accept invitation`);
//         }
//     };
//
//     const handleFriendClick = (username: string) => {
//         setSelectedFriend(username);
//         setWaitingMessage(null);
//     };
//
//     return (
//         <Dialog open={open} onClose={onClose} aria-labelledby="friends-list-title" maxWidth="xs" fullWidth>
//             {/* Conditionally render DialogTitle */}
//             {!waitingMessage && (
//                 <DialogTitle id="friends-list-title" align="center" sx={{ fontWeight: "bold" }}>
//                     Select a Friend
//                 </DialogTitle>
//             )}
//             <DialogContent>
//                 {!waitingMessage && (
//                     <List>
//                         {friends.map((friend) => (
//                             <ListItem key={friend.username} disablePadding>
//                                 <ListItemButton
//                                     onClick={() => handleFriendClick(friend.username)}
//                                     selected={friend.username === selectedFriend}
//                                 >
//                                     <ListItemText
//                                         primary={friend.username}
//                                         primaryTypographyProps={{
//                                             fontWeight: friend.username === selectedFriend ? "bold" : "normal",
//                                         }}
//                                     />
//                                 </ListItemButton>
//                             </ListItem>
//                         ))}
//                     </List>
//                 )}
//                 {waitingMessage && (
//                     <Typography
//                         variant="body2"
//                         align="center"
//                         color="primary"
//                         sx={{ mt: 2, fontStyle: "italic" }}
//                     >
//                         {waitingMessage}
//                     </Typography>
//                 )}
//             </DialogContent>
//             <DialogActions sx={{ justifyContent: "center", px: 3, pb: 2 }}>
//                 {!waitingMessage && (
//                     <Button
//                         onClick={handleSelect}
//                         variant="contained"
//                         color="primary"
//                         disabled={!selectedFriend}
//                         sx={{
//                             textTransform: "none",
//                             fontWeight: "bold",
//                             px: 3,
//                             boxShadow: "none",
//                             ":hover": { backgroundColor: "primary.dark" },
//                         }}
//                     >
//                         Select
//                     </Button>
//                 )}
//
//                 <Button
//                     onClick={onClose}
//                     variant="contained"
//                     color="secondary"
//                     sx={{
//                         textTransform: "none",
//                         fontWeight: "bold",
//                         boxShadow: "none",
//                         ":hover": { backgroundColor: "secondary.dark" },
//                     }}
//                 >
//                     Close
//                 </Button>
//             </DialogActions>
//         </Dialog>
//     );
// };
//
// export default ListOfFriendsPopUp;
//
//
//

















import React, { useState } from "react";
import {
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography,
    Button,
    List,
    ListItem,
    ListItemText,
    ListItemButton,
} from "@mui/material";

interface Friend {
    username: string;
}

interface ListOfFriendsPopUpProps {
    open: boolean;
    onClose: () => void;
    friends: Friend[];
}



const ListOfFriendsPopUp: React.FC<ListOfFriendsPopUpProps> = ({ open, onClose, friends }) => {
    const [selectedFriend, setSelectedFriend] = useState<string | null>(null);
    const [waitingMessage, setWaitingMessage] = useState<string | null>(null);

    const handleSelect = () => {
        if (selectedFriend) {
            setWaitingMessage(`Waiting for ${selectedFriend} to accept invitation`);
        }
    };

    const handleFriendClick = (username: string) => {
        setSelectedFriend(username);
        setWaitingMessage(null); // Clear any previous waiting message
    };

    const handleClose = () => {
        // Reset states to ensure the next time you open the popup, it's in the initial state
        setSelectedFriend(null);
        setWaitingMessage(null);
        onClose(); // Close the dialog
    };

    return (
        <Dialog open={open} onClose={handleClose} aria-labelledby="friends-list-title" maxWidth="xs" fullWidth>
            <DialogTitle id="friends-list-title" align="center" sx={{ fontWeight: "bold" }}>
                Select a Friend
            </DialogTitle>
            <DialogContent>
                {!waitingMessage && (
                    <List>
                        {friends.map((friend) => (
                            <ListItem key={friend.username} disablePadding>
                                <ListItemButton
                                    onClick={() => handleFriendClick(friend.username)}
                                    selected={friend.username === selectedFriend}
                                >
                                    <ListItemText
                                        primary={friend.username}
                                        primaryTypographyProps={{
                                            fontWeight: friend.username === selectedFriend ? "bold" : "normal",
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                )}
                {waitingMessage && (
                    <Typography
                        variant="body2"
                        align="center"
                        color="primary"
                        sx={{ mt: 2, fontStyle: "italic" }}
                    >
                        {waitingMessage}
                    </Typography>
                )}
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", px: 3, pb: 2 }}>
                {!waitingMessage && (
                    <Button
                        onClick={handleSelect}
                        variant="contained"
                        color="primary"
                        disabled={!selectedFriend}
                        sx={{
                            textTransform: "none",
                            fontWeight: "bold",
                            px: 3,
                            boxShadow: "none",
                            ":hover": { backgroundColor: "primary.dark" },
                        }}
                    >
                        Select
                    </Button>
                )}

                <Button
                    onClick={handleClose}  // Close and reset state
                    variant="contained"
                    color="secondary"
                    sx={{
                        textTransform: "none",
                        fontWeight: "bold",
                        boxShadow: "none",
                        ":hover": { backgroundColor: "secondary.dark" },
                    }}
                >
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ListOfFriendsPopUp;
