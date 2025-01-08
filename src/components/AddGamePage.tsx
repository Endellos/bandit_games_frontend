import React, {useState} from "react";
import {Box, Button, CircularProgress, Paper, Rating, TextField, Typography} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {useUploadAchievements, useUploadGame} from "../hooks/useGames"; // Import the custom hook
import {CheckCircle2} from "lucide-react";

const AddGamePage = () => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        genre: "",
        price: "",
        releaseDate: "",
        rating: 0,
        ageLimit: "",
        url: "",
    });

    const [achievementsJson, setAchievementsJson] = useState("");
    const [jsonError, setJsonError] = useState<string | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const [isGameAdded, setIsGameAdded] = useState(false);
    const {mutate: uploadGame, isPending} = useUploadGame(); // Use the custom hook
    const {mutate: uploadAchievements, isPending: isUploadingAchievements} = useUploadAchievements();
    const navigate = useNavigate();
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleRatingChange = (_event: React.SyntheticEvent, newValue: number | null) => {
        setFormData((prev) => ({
            ...prev,
            rating: newValue || 0,
        }));
    };

    const handleAchievementsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setAchievementsJson(e.target.value);
        setJsonError(null);
    };

    const handleUploadAchievements = () => {
        try {
            // Validate JSON format
            const achievements = JSON.parse(achievementsJson);

            // Validate required structure
            if (!achievements.achievements || !Array.isArray(achievements.achievements)) {
                throw new Error('Invalid achievements format. Must include "achievements" array.');
            }

            // Validate each achievement
            achievements.achievements.forEach((achievement: any, index: number) => {
                if (!achievement.gameName || !achievement.name || !achievement.description ||
                    !achievement.criteria || !Array.isArray(achievement.criteria) ||
                    typeof achievement.rewardPoints !== 'number') {
                    throw new Error(`Invalid achievement format at index ${index}`);
                }
            });

            uploadAchievements(achievements, {
                onSuccess: () => {
                    setJsonError(null);
                    setAchievementsJson("");
                    setShowSuccess(true);
                    setTimeout(() => {
                        navigate("/store");
                    }, 3000);
                },
                onError: (error: Error) => {
                    setJsonError(error.message || "Failed to upload achievements. Please try again.");
                    console.error("Error uploading achievements:", error);
                },
            });
        } catch (e: any) {
            setJsonError(e.message || "Invalid JSON format. Please check your input.");
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const payload = {
            name: formData.name,
            description: formData.description,
            genre: formData.genre.toUpperCase(),
            price: parseFloat(formData.price),
            releaseDate: formData.releaseDate,
            rating: formData.rating,
            ageLimit: parseInt(formData.ageLimit),
            url: formData.url,
        };

        // Use the mutation function to upload game
        uploadGame(payload, {
            onSuccess: () => {
                // navigate("/store"); // Redirect to store after success
                setIsGameAdded(true);
                setTimeout(() => setIsGameAdded(false), 3000);
            },
            onError: (error) => {
                console.error("Error uploading game:", error);
                setError("Failed to add the game. Please try again.");
            },
        });
    };

    return (
        <Box
            component="div"
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                minWidth: "100vw", // Ensures full width
                padding: "20px",
                backgroundColor: "#121212",
                boxSizing: "border-box",
            }}
        >
            <Paper
                elevation={4}
                sx={{
                    padding: "32px",
                    width: "100%",
                    maxWidth: "600px",
                    borderRadius: "12px",
                }}
            >
                <Typography
                    variant="h4"
                    textAlign="center"
                    gutterBottom
                    sx={{color: "#1A1A1A", fontWeight: "bold"}}
                >
                    Add New Game
                </Typography>

                {error && (
                    <Typography color="error" textAlign="center" mb={2}>
                        {error}
                    </Typography>
                )}

                <form onSubmit={handleSubmit} style={{display: "flex", flexDirection: "column", gap: "20px"}}>
                    <TextField
                        label="Game Title"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Description"
                        name="description"
                        multiline
                        rows={3}
                        value={formData.description}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Genre"
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Price (€)"
                        name="price"
                        type="number"
                        value={formData.price}
                        onChange={handleChange}
                        fullWidth
                        required
                    />
                    <TextField
                        label="Release Date"
                        name="releaseDate"
                        type="date"
                        InputLabelProps={{shrink: true}}
                        value={formData.releaseDate}
                        onChange={handleChange}
                        fullWidth
                        required
                    />

                    <TextField
                        label="Age Limit"
                        name="ageLimit"
                        type="number"
                        value={formData.ageLimit}
                        onChange={handleChange}
                        fullWidth
                        required
                    />

                    <TextField
                        label="Game URL"
                        name="url"
                        multiline
                        value={formData.url}
                        onChange={handleChange}
                        fullWidth
                        required
                    />

                    <Box display="flex" flexDirection="column" gap={1}>
                        <Typography variant="body1" fontWeight="bold">
                            Rating:
                        </Typography>
                        <Rating
                            name="rating"
                            value={formData.rating}
                            onChange={handleRatingChange}
                            precision={0.5}
                            max={5}
                        />
                    </Box>
                    <Box mt={2} display="flex" justifyContent="center">
                        <Button
                            variant="contained"
                            color={isGameAdded ? "success" : "primary"}
                            type="submit"
                            disabled={isPending || isGameAdded}
                            sx={{
                                transition: "all 0.3s ease",
                            }}
                        >
                            {isPending ? (
                                <CircularProgress size={24} color="inherit"/>
                            ) : isGameAdded ? (
                                <>
                                    <CheckCircle2 size={20} style={{marginRight: "8px"}}/>
                                    Game Added!
                                </>
                            ) : (
                                "Add Game"
                            )}
                        </Button>
                    </Box>
                    {isGameAdded && (
                        <Typography
                            color="success.main"
                            textAlign="center"
                            mt={2}
                            sx={{
                                animation: "fadeIn 0.5s ease-in",
                            }}
                        >
                            Game added successfully!
                        </Typography>
                    )}

                    <Box sx={{mt: 3}}>
                        <Typography variant="h6" gutterBottom>
                            Game Achievements
                        </Typography>
                        <TextField
                            label="Achievements JSON"
                            multiline
                            rows={6}
                            value={achievementsJson}
                            onChange={handleAchievementsChange}
                            fullWidth
                            error={!!jsonError}
                            helperText={jsonError}
                            placeholder='{"achievements": [{"gameName": "gameName", "name": "achievement name", ...}]}'
                        />
                        <Box mt={2} display="flex" justifyContent="flex-end" alignItems="center" gap={2}>
                            {showSuccess && (
                                <Box display="flex" alignItems="center" gap={1}>
                                    <CheckCircle2 className="text-green-500" size={24}/>
                                    <Typography color="success.main">
                                        Achievements uploaded successfully!
                                    </Typography>
                                </Box>
                            )}
                            <Button
                                variant="outlined"
                                onClick={handleUploadAchievements}
                                disabled={isUploadingAchievements || !achievementsJson}
                            >
                                {isUploadingAchievements ? (
                                    <CircularProgress size={24}/>
                                ) : (
                                    "Upload Achievements"
                                )}
                            </Button>
                        </Box>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default AddGamePage;
