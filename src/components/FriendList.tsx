import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    CardHeader,
    CircularProgress,
    Divider,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography
} from "@mui/material";
import Friend from "../model/Friend.ts";
import FriendSearch from "./FriendSearch.tsx";
import {useFriendManagement} from '../hooks/useFriendManagement';

export const FriendsList = ({friends, userId}: { friends: Friend[], userId: string }) => {
    const {
        isRemovingFriend,
        handleRemoveFriend
    } = useFriendManagement(userId);

    return (
        <Card sx={{backgroundColor: "#1f1f1f", color: "#fff"}}>
            <CardHeader title="My Friends"/>
            <Divider sx={{backgroundColor: "#444"}}/>
            <CardContent>
                {/* Search is always visible */}
                <FriendSearch userId={userId} friends={friends}/>

                {/* Show friends list if there are friends */}
                {friends && friends.length > 0 ? (

                    <List>
                        {friends.map((friend) => (
                            <ListItem key={friend.friendId}>
                                <ListItemIcon>
                                    <Avatar sx={{backgroundColor: "#444"}}>
                                        {friend.username[0].toUpperCase()}
                                    </Avatar>
                                </ListItemIcon>
                                <ListItemText
                                    primary={friend.username}
                                    secondary={
                                        <Typography
                                            component="span"
                                            sx={{
                                                color: '#e0e0e0',
                                                '& span': {
                                                    color: '#90caf9',
                                                    marginLeft: '4px',
                                                    marginRight: '4px'
                                                }
                                            }}
                                        >
                                            Rating: <span>{friend.rating}</span> |
                                            Country: <span>{friend.country}</span>
                                        </Typography>
                                    }
                                    primaryTypographyProps={{
                                        color: "#fff"
                                    }}
                                />
                                <Button
                                    variant="outlined"
                                    color="error"
                                    onClick={() => handleRemoveFriend(friend.friendId)}
                                    disabled={isRemovingFriend}
                                >
                                    {isRemovingFriend ? (
                                        <CircularProgress size={24}/>
                                    ) : (
                                        'Remove Friend'
                                    )}
                                </Button>
                            </ListItem>
                        ))}
                    </List>
                ) : (
                    <Box sx={{
                        textAlign: 'center',
                        py: 3,
                        backgroundColor: '#2c2c2c',
                        borderRadius: 1,
                        mt: 2
                    }}>
                        <Typography color="#bbb">
                            No friends added yet. Use the search bar above to find and add friends.
                        </Typography>
                    </Box>
                )}
            </CardContent>
        </Card>
    );
};

export default FriendsList;