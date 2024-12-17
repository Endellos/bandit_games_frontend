import React, {useState} from "react";
import {Box, Button, CircularProgress, Paper, Rating, TextField, Typography} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {uploadGameMetadata} from "../services/backend.ts";

const AddGameForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        genre: "",
        price: "",
        releaseDate: "",
        rating: 0,
        ageLimit: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();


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
            rating: newValue || 0, // Update rating or set to 0
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            const payload = {
                name: formData.name,
                description: formData.description,
                genre: formData.genre.toUpperCase(),
                price: parseFloat(formData.price),
                releaseDate: formData.releaseDate,
                rating: formData.rating,
                ageLimit: parseInt(formData.ageLimit),
            };

            console.log("Payload Sent:", payload);

            // Call the centralized method in backend.ts
            await uploadGameMetadata(payload);

            navigate("/store"); // Redirect to the store page after success
        } catch (err) {
            console.error("Error while uploading the game:", err);
            setError("Failed to add the game. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Box
            component="div"
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                padding: "20px",
                boxSizing: "border-box",
                backgroundColor: "#121212", // Dark background
                minWidth: "100vw", // Ensures full width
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

                    {/* Rating Input */}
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
                        <Button variant="contained" color="primary" type="submit" disabled={isLoading}>
                            {isLoading ? <CircularProgress size={24}/> : "Add Game"}
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default AddGameForm;
