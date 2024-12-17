import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    CardHeader,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    FormControl,
    Grid,
    InputLabel,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    MenuItem,
    Select,
    SelectChangeEvent,
    TextField,
    Typography
} from "@mui/material";
// import Grid from "@mui/material/Grid2";
// import Grid from "@mui/material/Unstable_Grid2";
import React, {useContext, useEffect, useState} from "react";
import SecurityContext from "../context/SecurityContext.ts";
import axios from "axios";
import {getToken} from "../services/auth.ts";
import {countries} from "../model/Countries.ts";
import {fetchUserProfile} from "../services/backend.ts";
import Friend from "../model/Friend.ts";
import UserData from "../model/UserData.ts";
import Game from "../model/Game.ts";
import playerAvatar from '../assets/player-avatar.png';


const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL;


export const ProfilePage = () => {
    const {loggedInUser} = useContext(SecurityContext); // Use SecurityContext to access the loggedInUser
    const [isProfileComplete, setIsProfileComplete] = useState<boolean>(false);
    const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        birthday: "",
        gender: "",
        location: "",
    });

    const [userData, setUserData] = useState<UserData | null>(null); // Holds the full user profile data


    useEffect(() => {
        const fetchProfile = async () => {
            if (!loggedInUser?.userId) return;

            try {
                // Fetch user profile
                const user = await fetchUserProfile(loggedInUser.userId);

                const isIncomplete =
                    !user.birthDate || !user.gender || !user.country;

                setIsProfileComplete(!isIncomplete);

                setFormData({
                    firstName: user.firstName || "",
                    lastName: user.lastName || "",
                    birthday: user.birthDate || "", // Handle null safely
                    gender: user.gender || "", // Handle null safely
                    location: user.country || "", // Handle null safely
                });

                setIsFormOpen(isIncomplete); // True if the profile is incomplete
                setUserData(user); // StorePage full user data for dynamic rendering
            } catch (error) {
                console.error("Error fetching user profile:", error);
            }
        };

        fetchProfile().then(r => console.log("ProfilePage fetched successfully!" + r));
    }, [loggedInUser]);


    const handleFormSubmit = () => {
        const {birthday, gender, location} = formData;

        if (!birthday || !gender || !location) {
            alert("Please fill all required fields.");
            return;
        }

        const accessToken = getToken();
        if (!accessToken) {
            alert("Authentication token is missing. Please log in again.");
            return;
        }

        axios
            .put(
                `${BACKEND_CORE_URL}/user/update-demographics`,
                {
                    userId: loggedInUser?.userId,
                    birthDate: birthday,
                    gender,
                    country: location,
                },
                {
                    headers: {Authorization: `Bearer ${accessToken}`},
                }
            )
            .then(() => {
                // Mark profile as complete and close form
                setIsProfileComplete(true);
                setIsFormOpen(false);
                alert("ProfilePage updated successfully!");
            })
            .catch((error) => {
                console.error("Error updating profile:", error.response?.data || error.message);
                alert("Failed to update profile. Please try again.");
            });
    };


    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent<string>
    ) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    /*    const renderGameAchievements = (gameAchievements: { [key: string]: Achievement[] }) => {
            return Object.entries(gameAchievements).map(([gameKey, achievements]) => (
                <Card key={gameKey} sx={{backgroundColor: "#1f1f1f", color: "#fff", marginBottom: 2}}>
                    <CardHeader title={`${gameKey.split('(')[0]} Achievements`}/>
                    <Divider sx={{backgroundColor: "#444"}}/>
                    <CardContent>
                        {achievements.map((achievement, index) => (
                            <Chip
                                key={index}
                                label={achievement.achievementName}
                                color={achievement.locked ? "default" : "primary"}
                                sx={{
                                    margin: "5px",
                                    backgroundColor: achievement.locked ? "#444" : "#4caf50",
                                    color: "#fff"
                                }}
                            />
                        ))}
                    </CardContent>
                </Card>
            ));
        };*/

    const renderFriendsList = (friends: Friend[]) => {
        return (
            <Card sx={{backgroundColor: "#1f1f1f", color: "#fff"}}>
                <CardHeader title="My Friends"/>
                <Divider sx={{backgroundColor: "#444"}}/>
                <CardContent>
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
                                    secondary={`Rating: ${friend.rating} | Country: ${friend.country}`}
                                    sx={{color: "#fff"}}
                                />
                                <Button variant="outlined" color="primary">
                                    View Profile
                                </Button>
                            </ListItem>
                        ))}
                    </List>
                </CardContent>
            </Card>
        );
    };

    if (!userData) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100vh', // Full screen height for centering
                    minWidth: '100vw', // Full screen width for centering
                    width: '100%',
                    backgroundColor: '#1f1f1f', // Match background color
                    color: '#fff', // Ensure color consistency
                }}
            >
                <Box sx={{textAlign: 'center'}}>
                    <CircularProgress size={50} sx={{color: '#4caf50'}}/>
                    <Typography variant="h6" sx={{marginTop: 2}}>
                        Loading profile, please wait...
                    </Typography>
                </Box>
            </Box>
        );
    }


    return (
        <Box sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "top",
            minHeight: "100vh", // Ensures full height
            minWidth: "100vw", // Ensures full width
            padding: "50px 10px", // Padding on all sides
            boxSizing: "border-box",
            backgroundColor: "#121212",
        }}>
            <Dialog open={isFormOpen && !isProfileComplete} maxWidth="sm" fullWidth>
                <DialogTitle>Complete Your Profile</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" style={{marginBottom: "20px"}}>
                        Please complete the form below to proceed. Your data will remain private and secure.
                    </Typography>
                    <TextField
                        type="text"
                        label="First Name"
                        name="firstName"
                        onChange={handleChange}
                        value={formData.firstName}
                        fullWidth
                        style={{marginBottom: "20px"}}
                    />
                    <TextField
                        type="text"
                        label="Last Name"
                        name="lastName"
                        onChange={handleChange}
                        value={formData.lastName}
                        fullWidth
                        style={{marginBottom: "20px"}}
                    />
                    <TextField
                        type="date"
                        label="Birthday"
                        name="birthday"
                        onChange={handleChange}
                        value={formData.birthday}
                        fullWidth
                        InputLabelProps={{shrink: true}}
                        style={{marginBottom: "20px"}}
                    />
                    <FormControl fullWidth style={{marginBottom: "20px"}}>
                        <InputLabel>Gender</InputLabel>
                        <Select name="gender" value={formData.gender} onChange={handleChange}>
                            <MenuItem value="MALE">MALE</MenuItem>
                            <MenuItem value="FEMALE">FEMALE</MenuItem>
                            <MenuItem value="OTHER">OTHER</MenuItem>
                        </Select>
                    </FormControl>
                    <FormControl fullWidth>
                        <InputLabel>Location</InputLabel>
                        <Select name="location" value={formData.location} onChange={handleChange}>
                            {countries.map((country, index) => (
                                <MenuItem key={index} value={country}>
                                    {country}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </DialogContent>
                <DialogActions>
                    <Button variant="contained" color="primary" onClick={handleFormSubmit} fullWidth>
                        Submit and Continue
                    </Button>
                </DialogActions>
            </Dialog>

            <Box sx={{mt: 5, display: 'flex', gap: 4, width: "100%", minWidth: "100vw"}}>
                <Box sx={{
                    flex: 1,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    padding: "50px",
                }}>
                    <Grid container spacing={5}>
                        <Grid item xs={12} md={6}>
                            <Card sx={{backgroundColor: "#1f1f1f", color: "#fff"}}>
                                <CardHeader
                                    avatar={
                                        <Avatar
                                            src={playerAvatar}  //Temporary avatar
                                            // src={userData.avatar}
                                            sx={{
                                                width: 150,
                                                height: 150,
                                                border: "2px solid #fff",
                                            }}
                                        />
                                    }
                                    title={<Typography
                                        variant="h5">{userData.firstName} {userData.lastName}</Typography>}
                                    subheader={
                                        <Typography sx={{color: "#bbb"}}>
                                            Email: {userData.email}
                                        </Typography>
                                    }
                                />
                                <Divider sx={{backgroundColor: "#444"}}/>
                                <CardContent>
                                    <Typography variant="body1">
                                        {/*<strong>Name:</strong> {userData.firstName} {userData.lastName}<br/>*/}
                                        <strong>Gender:</strong> {userData.gender}<br/>
                                        <strong>Birth Date:</strong> {userData.birthDate}<br/>
                                        <strong>Country:</strong> {userData.country}
                                    </Typography>
                                </CardContent>
                                <Divider sx={{backgroundColor: "#444"}}/>
                            </Card>

                            <Card sx={{backgroundColor: "#1f1f1f", color: "#fff", marginTop: 3}}>
                                <CardHeader title="Battleship StatisticsPage"/>
                                <Divider sx={{backgroundColor: "#444"}}/>
                                <CardContent>
                                    {/* Always show the Battleship game stats first */}
                                    <Typography variant="h6">BattleShip</Typography>
                                    <Typography variant="body1">
                                        <strong>Games Played:</strong> {userData.gamesPlayed || 0}
                                        <br/>
                                        <strong>Games Won:</strong> {userData.gamesWon || 0}
                                        <br/>
                                        <strong>Rating:</strong> {userData.rating ? userData.rating.toFixed(1) : "N/A"}
                                    </Typography>
                                </CardContent>
                                <Divider sx={{backgroundColor: "#444", marginY: 2}}/>
                                <CardContent>
                                    <Typography variant="h6" sx={{marginBottom: 2}}>
                                        Other Games
                                    </Typography>
                                    {userData.games && userData.games.length > 0 ? (
                                        userData.games
                                            .filter((game: Game) => game.name !== "BattleShip") // Exclude Battleship to avoid duplication
                                            .map((game: Game, index: number) => (
                                                <Box
                                                    key={index}
                                                    sx={{
                                                        backgroundColor: "#2c2c2c",
                                                        borderRadius: "8px",
                                                        padding: "10px",
                                                        marginBottom: "10px",
                                                    }}
                                                >
                                                    <Typography variant="subtitle1">{game.name}</Typography>
                                                    <Typography variant="body2">
                                                        <strong>Description:</strong> {game.description}
                                                    </Typography>
                                                    <Typography variant="body2">
                                                        <strong>Genre:</strong> {game.genre}
                                                    </Typography>
                                                    <Typography variant="body2">
                                                        <strong>Price:</strong> ${Number(game.price).toFixed(2)}
                                                    </Typography>
                                                    <Typography variant="body2">
                                                        <strong>Age Limit:</strong> {game.ageLimit}+
                                                    </Typography>
                                                </Box>
                                            ))
                                    ) : (
                                        <Typography variant="body2" sx={{color: "#ccc"}}>
                                            No other games found.
                                        </Typography>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Right Section */}
                        <Grid item xs={12} md={6}>
                            {/* Achievements Card */}
                            <Card sx={{backgroundColor: "#1f1f1f", color: "#fff", marginBottom: 3}}>
                                <CardHeader title="Game Achievements"/>
                                <Divider sx={{backgroundColor: "#444"}}/>
                                <CardContent>
                                    {userData?.gameAchievements ? (
                                        Object.entries(userData.gameAchievements).map(([gameKey, achievements], index) => {
                                            // Extract game name and description from the key
                                            const gameDetails = /gameName=(.*?), description=(.*?),/.exec(gameKey);
                                            const gameName = gameDetails?.[1] || "Unknown Game";
                                            const gameDescription = gameDetails?.[2] || "No description available.";

                                            return (
                                                <Box key={index} sx={{marginBottom: 3}}>
                                                    <Typography variant="h6" sx={{marginBottom: 1}}>
                                                        {gameName}
                                                    </Typography>
                                                    <Typography variant="body2" sx={{marginBottom: 2}}>
                                                        {gameDescription}
                                                    </Typography>

                                                    {/* Unlocked Achievements */}
                                                    <Typography variant="subtitle1">Unlocked Achievements</Typography>
                                                    <Box sx={{marginBottom: 2}}>
                                                        {achievements
                                                            .filter((achievement) => !achievement.locked)
                                                            .map((achievement, index) => (
                                                                <Chip
                                                                    key={index}
                                                                    label={achievement.achievementName}
                                                                    sx={{
                                                                        backgroundColor: "#4caf50",
                                                                        color: "#fff",
                                                                        margin: "5px",
                                                                    }}
                                                                />
                                                            ))}
                                                        {achievements.filter((achievement) => !achievement.locked).length === 0 && (
                                                            <Typography variant="body2" sx={{color: "#bbb"}}>
                                                                No unlocked achievements.
                                                            </Typography>
                                                        )}
                                                    </Box>

                                                    {/* Locked Achievements */}
                                                    <Typography variant="subtitle1">Locked Achievements</Typography>
                                                    <List>
                                                        {achievements
                                                            .filter((achievement) => achievement.locked)
                                                            .map((achievement, index) => (
                                                                <ListItem key={index}>
                                                                    <ListItemIcon>
                                                                        <Avatar
                                                                            sx={{
                                                                                backgroundColor: "#444",
                                                                            }}
                                                                        >
                                                                            🔒
                                                                        </Avatar>
                                                                    </ListItemIcon>
                                                                    <ListItemText
                                                                        primary={achievement.achievementName}
                                                                        sx={{
                                                                            color: "#bbb",
                                                                        }}
                                                                    />
                                                                </ListItem>
                                                            ))}
                                                        {achievements.filter((achievement) => achievement.locked).length === 0 && (
                                                            <Typography variant="body2" sx={{color: "#bbb"}}>
                                                                All achievements unlocked!
                                                            </Typography>
                                                        )}
                                                    </List>
                                                </Box>
                                            );
                                        })
                                    ) : (
                                        <Typography variant="body2" sx={{color: "#bbb"}}>
                                            No achievements found.
                                        </Typography>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            {userData.friends && userData.friends.length > 0 &&
                                renderFriendsList(userData.friends)}
                            {/*{userData.gameAchievements &&*/}
                            {/*    renderGameAchievements(userData.gameAchievements)}*/}
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </Box>
    );

};

export default ProfilePage;
