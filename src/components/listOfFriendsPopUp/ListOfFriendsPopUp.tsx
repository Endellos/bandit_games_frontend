import React, {useContext, useState} from "react";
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
import useInviteFriendToPlay from "../../hooks/useInviteFriendToPlay.ts";
import SecurityContext from "../../context/SecurityContext.ts";

interface PlayerFriend {
    username: string;
}

interface ListOfFriendsPopUpProps {
    open: boolean;
    onClose: () => void;
    friends: PlayerFriend[];
    gameId: string;
}



const ListOfFriendsPopUp: React.FC<ListOfFriendsPopUpProps> = ({ open, onClose, friends, gameId }) => {

    const {loggedInUser} = useContext(SecurityContext);
    const [selectedFriend, setSelectedFriend] = useState<string | null>(null);
    const [waitingMessage, setWaitingMessage] = useState<string | null>(null);
    const { handleFriendChosenToPlay } = useInviteFriendToPlay(loggedInUser?.userId, "edba2757-9f7f-4ee5-a627-a45ac956da56", gameId);

    const handleSelect = () => {
        if (selectedFriend) {
            setWaitingMessage(`Waiting for ${selectedFriend} to accept invitation`);
            handleFriendChosenToPlay();
        }
    };

    const handleFriendClick = (username: string) => {
        setSelectedFriend(username);
        setWaitingMessage(null);
    };

    const handleClose = () => {
        setSelectedFriend(null);
        setWaitingMessage(null);
        onClose();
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
