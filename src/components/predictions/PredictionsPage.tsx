import { useState } from 'react';
import {
    Box,
    Typography,
    TextField,
    Button,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
} from '@mui/material';

type FormData = {
    total_games_played: string;
    total_moves: string;
    total_wins: string;
    total_losses: string;
    total_time_played_minutes: string;
    gender: string;
    country: string;
    game_name: string;
    age: string;
};

const FormPage = () => {
    const [formData, setFormData] = useState<FormData>({
        total_games_played: '',
        total_moves: '',
        total_wins: '',
        total_losses: '',
        total_time_played_minutes: '',
        gender: '',
        country: '',
        game_name: '',
        age: '',
    });

    const handleChange = (field: keyof FormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        const isEmptyField = Object.values(formData).some((field) => field === '');
        if (isEmptyField) {
            alert('Please fill out all required fields.');
            return;
        }

        console.log('Submitted Data:', formData);
        alert('Form submitted successfully!');
    };

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100vw',
                height: '100vh',
                padding: 3,
                backgroundColor: '#121212', // Dark background for contrast
                color: 'white', // White text color
            }}
        >
            <Typography variant="h4" sx={{ marginBottom: 4, color: 'white' }}>
                Player Statistics Form
            </Typography>
            <Box
                component="form"
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    width: '100%',
                    maxWidth: 400,
                }}
            >
                {[
                    { label: 'Total Games Played', field: 'total_games_played', type: 'number' },
                    { label: 'Total Moves', field: 'total_moves', type: 'number' },
                    { label: 'Total Wins', field: 'total_wins', type: 'number' },
                    { label: 'Total Losses', field: 'total_losses', type: 'number' },
                    { label: 'Total Time Played (Minutes)', field: 'total_time_played_minutes', type: 'number' },
                    { label: 'Country', field: 'country', type: 'text' },
                    { label: 'Game Name', field: 'game_name', type: 'text' },
                    { label: 'Age', field: 'age', type: 'number' },
                ].map(({ label, field, type }) => (
                    <TextField
                        key={field}
                        label={label}
                        type={type}
                        value={formData[field as keyof FormData]} // Ensure TypeScript knows that field is a key of FormData
                        onChange={(e) => handleChange(field as keyof FormData, e.target.value)} // Cast field as keyof FormData
                        required
                        sx={{
                            '& .MuiInputBase-input': { color: 'white' },
                            '& .MuiInputLabel-root': { color: 'white' },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': { borderColor: 'white' },
                                '&:hover fieldset': { borderColor: 'white' },
                                '&.Mui-focused fieldset': { borderColor: 'white' },
                            },
                        }}
                    />
                ))}
                <FormControl fullWidth required>
                    <InputLabel
                        sx={{
                            color: 'white',
                            '&.Mui-focused': {
                                color: 'white', // Keep the label color white on focus
                            },
                            '&.MuiInputLabel-shrink': {
                                top: '-5px', // Ensure the label is moved up when shrunk
                                color: 'white',
                            },
                            transition: 'top 0.2s ease-in-out', // Smooth transition for label position
                        }}
                        shrink={formData.gender !== ''} // Ensures the label shrinks when a value is selected
                    >
                        Gender
                    </InputLabel>
                    <Select
                        value={formData.gender}
                        onChange={(e) => handleChange('gender', e.target.value)}
                        sx={{
                            '& .MuiInputBase-input': { color: 'white' },
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
                            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
                        }}
                    >
                        <MenuItem value="Male">Male</MenuItem>
                        <MenuItem value="Female">Female</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                    </Select>
                </FormControl>

                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSubmit}
                    sx={{
                        marginTop: 2,
                        backgroundColor: 'white',
                        color: '#121212',
                        '&:hover': { backgroundColor: '#f5f5f5' },
                    }}
                >
                    Submit
                </Button>
            </Box>
        </Box>
    );
};

export default FormPage;
