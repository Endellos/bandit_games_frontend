import {Avatar, Box, Button, Card, CardContent, CircularProgress, TextField, Typography} from "@mui/material";
import {useMemo, useState} from "react";
import {useFriendManagement} from "../hooks/useFriendManagement.ts";
import Friend from "../model/Friend.ts";

const FriendSearch = ({userId, friends}: { userId: string, friends: Friend[] }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const {
        searchResult,
        isSearching,
        searchError,
        isAddingFriend,
        searchUser,
        handleAddFriend
    } = useFriendManagement(userId);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            searchUser(searchQuery.trim());
        }
    };

    const isAlreadyFriend = useMemo(() => {
        if (!searchResult) return false;
        return friends.some(friend => friend.username === searchResult.username);
    }, [searchResult, friends]);


    return (
        <Box sx={{mb: 2}}>
            <form onSubmit={handleSearch}>
                <Box sx={{display: 'flex', gap: 1, mb: 2}}>
                    <TextField
                        fullWidth
                        size="small"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search friend by username"
                        sx={{
                            backgroundColor: '#2c2c2c',
                            input: {color: '#fff'},
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {borderColor: '#444'},
                                '&:hover fieldset': {borderColor: '#666'},
                            }
                        }}
                    />
                    <Button
                        variant="contained"
                        type="submit"
                        disabled={isSearching}
                        sx={{minWidth: '100px'}}
                    >
                        {isSearching ? <CircularProgress size={24}/> : 'Search'}
                    </Button>
                </Box>
            </form>

            {searchError && (
                <Typography color="error" sx={{mb: 2}}>
                    User not found
                </Typography>
            )}

            {searchResult && (
                <Card sx={{backgroundColor: '#2c2c2c', mb: 2}}>
                    <CardContent sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                        <Avatar sx={{bgcolor: '#444'}}>
                            {searchResult.username?.[0]?.toUpperCase()}
                        </Avatar>
                        <Box sx={{flex: 1}}>
                            <Typography color="white">{searchResult.username}</Typography>
                            <Typography color="#bbb" variant="body2">
                                {searchResult.country}
                            </Typography>
                        </Box>
                        {isAlreadyFriend ? (
                            <Button
                                variant="contained"
                                disabled
                                sx={{
                                    bgcolor: '#666',
                                    '&:disabled': {
                                        color: '#fff',
                                        opacity: 0.7
                                    }
                                }}
                            >
                                Already Friends
                            </Button>
                        ) : (
                            <Button
                                variant="contained"
                                color="primary"
                                onClick={() => handleAddFriend(searchResult.userId)}
                                disabled={isAddingFriend}
                            >
                                {isAddingFriend ? <CircularProgress size={24}/> : 'Add Friend'}
                            </Button>
                        )}
                    </CardContent>
                </Card>
            )}
        </Box>
    );
};

export default FriendSearch;