import React, {useState} from "react";
import {Box, Button, CircularProgress, Paper, TextField, Typography} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {uploadGameMetadata} from "../services/backend.ts";

const AddGameForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        genre: "",
        price: "",
        releaseDate: "",
        rating: "",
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
                rating: parseFloat(formData.rating),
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
            component={Paper}
            elevation={3}
            p={4}
            m="auto"
            maxWidth={500}
            display="flex"
            flexDirection="column"
            gap={2}
        >
            <Typography variant="h4" textAlign="center" gutterBottom>
                Add New Game
            </Typography>

            {error && (
                <Typography color="error" textAlign="center">
                    {error}
                </Typography>
            )}

            <form onSubmit={handleSubmit}>
                <TextField label="Game Title" name="name" value={formData.name} onChange={handleChange} fullWidth
                           required/>
                <TextField label="Description" name="description" value={formData.description} onChange={handleChange}
                           fullWidth required/>
                <TextField label="Genre" name="genre" value={formData.genre} onChange={handleChange} fullWidth
                           required/>
                <TextField label="Price" name="price" type="number" value={formData.price} onChange={handleChange}
                           fullWidth required/>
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
                    label="Rating"
                    name="rating"
                    type="number"
                    inputProps={{step: "0.1"}}
                    value={formData.rating}
                    onChange={handleChange}
                    fullWidth
                    required
                />
                <TextField label="Age Limit" name="ageLimit" type="number" value={formData.ageLimit}
                           onChange={handleChange} fullWidth required/>

                <Box mt={2} display="flex" justifyContent="center">
                    <Button variant="contained" color="primary" type="submit" disabled={isLoading}>
                        {isLoading ? <CircularProgress size={24}/> : "Add Game"}
                    </Button>
                </Box>
            </form>
        </Box>
    );
};

export default AddGameForm;
