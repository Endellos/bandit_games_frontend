import React, {useState} from "react";
import {Box, Button, CircularProgress, Paper, Rating, TextField, Typography} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {useUploadGame} from "../hooks/useGames"; // Import the custom hook

const AddGamePage = () => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        genre: "",
        price: "",
        releaseDate: "",
        rating: 0,
        ageLimit: "",
    });

    const {mutate: uploadGame, isPending} = useUploadGame(); // Use the custom hook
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
        };

        // Use the mutation function to upload game
        uploadGame(payload, {
            onSuccess: () => {
                navigate("/store"); // Redirect to store after success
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

                    <TextField
                        label="Age Limit"
                        name="ageLimit"
                        type="number"
                        value={formData.ageLimit}
                        onChange={handleChange}
                        fullWidth
                        required
                    />

                    <Box mt={2} display="flex" justifyContent="center">
                        <Button variant="contained" color="primary" type="submit" disabled={isPending}>
                            {isPending ? <CircularProgress size={24} color="inherit"/> : "Add Game"}
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default AddGamePage;
