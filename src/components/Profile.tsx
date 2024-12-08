import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    CardHeader,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    FormControl,
    Grid,
    InputLabel,
    LinearProgress,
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

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL;

export const Profile = () => {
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

    useEffect(() => {
        if (loggedInUser?.userId) {
            const accessToken = getToken();
            if (!accessToken) {
                console.error("Access token is missing.");
                return;
            }

            axios
                .get(`${BACKEND_CORE_URL}/user/${loggedInUser.userId}`, {
                    headers: {Authorization: `Bearer ${accessToken}`},
                })
                .then((response) => {
                    const user = response.data;

                    // Ensure safe access for null values
                    const isIncomplete =
                        !user.birthDate ||
                        !user.gender ||
                        !user.country;

                    setIsProfileComplete(!isIncomplete);

                    setFormData({
                        firstName: user.firstName || "",
                        lastName: user.lastName || "",
                        birthday: user.birthDate || "", // Handle null safely
                        gender: user.gender || "", // Handle null safely
                        location: user.country || "", // Handle null safely
                    });

                    setIsFormOpen(isIncomplete); // True if the profile is incomplete
                    console.log("Fetched user data:", user); // Debug log
                })
                .catch((error) => {
                    console.error("Error fetching user profile:", error);
                });
        }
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
                alert("Profile updated successfully!");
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

    const userData = {
        avatar: "https://via.placeholder.com/150", // Placeholder avatar
        username: "JohnDoe",
        totalPoints: 2500,
        games: [
            {name: "Tic Tac Toe", wins: 4, losses: 2, level: 3},
            {name: "Connect 4", wins: 12, losses: 5, level: 7},
        ],
        progress: {
            currentPoints: 2500,
            maxPoints: 5000,
        },
        achievements: {
            unlocked: ["First Blood", "Direct Hit", "Destroy Carrier", "Friendship Goal", "Flawless Victory", "Lucky Strike"],
            locked: ["Destroy Submarine", "Strategic Mastermind", "Stealth Mode", "Total Destruction", "One Move Ahead", "Tactician Extraordinaire"],
        },
    };


    return (
        <Box>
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

            <Box sx={{
                mt: 5,
                display: 'flex',
                gap: 4,
                width: "100%",
                minWidth: "100vw"
            }}>
                {/* Main Content */}
                <Box
                    sx={{
                        flex: 1, // Takes up the remaining height after header/footer
                        display: "flex",
                        justifyContent: "center", // Center content horizontally
                        alignItems: "flex-start", // Align items to the top
                        padding: "50px", // General padding for spacing
                    }}
                >
                    <Grid
                        container
                        spacing={5}
                    >
                        {/* Left Section */}
                        <Grid item xs={12} md={6}>
                            <Card sx={{backgroundColor: "#1f1f1f", color: "#fff"}}>
                                <CardHeader
                                    avatar={
                                        <Avatar
                                            src={userData.avatar}
                                            sx={{
                                                width: 100,
                                                height: 100,
                                                border: "2px solid #fff",
                                            }}
                                        />
                                    }
                                    title={<Typography variant="h5">{userData.username}</Typography>}
                                    subheader={
                                        <Typography sx={{color: "#bbb"}}>
                                            Total Points: {userData.totalPoints}
                                        </Typography>
                                    }
                                />
                                <Divider sx={{backgroundColor: "#444"}}/>
                                <CardContent>
                                    <Typography variant="h6" sx={{marginBottom: 2}}>
                                        My Games
                                    </Typography>
                                    {userData.games.map((game, index) => (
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
                                                <strong>Level:</strong> {game.level}
                                            </Typography>
                                            <Typography variant="body2">
                                                <strong>Wins:</strong> {game.wins}{" "}
                                                <strong>Losses:</strong> {game.losses}
                                            </Typography>
                                        </Box>
                                    ))}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Right Section */}
                        <Grid item xs={12} md={6}>
                            <Card
                                sx={{
                                    backgroundColor: "#1f1f1f",
                                    color: "#fff",
                                    marginBottom: 3,
                                }}
                            >
                                <CardHeader title="Game Progress"/>
                                <Divider sx={{backgroundColor: "#444"}}/>
                                <CardContent>
                                    <Typography variant="h6">Total Points</Typography>
                                    <Box sx={{marginY: 2}}>
                                        <LinearProgress
                                            variant="determinate"
                                            value={
                                                (userData.progress.currentPoints /
                                                    userData.progress.maxPoints) *
                                                100
                                            }
                                            sx={{
                                                height: 10,
                                                borderRadius: 5,
                                                backgroundColor: "#444",
                                                "& .MuiLinearProgress-bar": {
                                                    backgroundColor: "#4caf50",
                                                },
                                            }}
                                        />
                                        <Typography
                                            variant="body2"
                                            sx={{textAlign: "center", marginTop: 1}}
                                        >
                                            {userData.progress.currentPoints}/
                                            {userData.progress.maxPoints}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>

                            <Card sx={{backgroundColor: "#1f1f1f", color: "#fff"}}>
                                <CardHeader title="Achievements"/>
                                <Divider sx={{backgroundColor: "#444"}}/>
                                <CardContent>
                                    <Typography variant="h6">Unlocked</Typography>
                                    <Box sx={{marginBottom: 2}}>
                                        {userData.achievements.unlocked.map((achievement, index) => (
                                            <Chip
                                                key={index}
                                                label={achievement}
                                                sx={{
                                                    backgroundColor: "#4caf50",
                                                    color: "#fff",
                                                    margin: "5px",
                                                }}
                                            />
                                        ))}
                                    </Box>

                                    <Typography variant="h6">Locked</Typography>
                                    <List>
                                        {userData.achievements.locked.map((achievement, index) => (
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
                                                    primary={achievement}
                                                    sx={{
                                                        color: "#bbb",
                                                    }}
                                                />
                                            </ListItem>
                                        ))}
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </Box>
    );

};

export default Profile;
