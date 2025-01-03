// import { useState } from 'react';
// import {
//     Box,
//     Typography,
//     TextField,
//     Button,
//     Select,
//     MenuItem,
//     FormControl,
//     InputLabel,
// } from '@mui/material';
// import PredictionFormData from "../../model/PredictionFormData.ts";
// import {useSendDataForPredictions} from "../../hooks/useSendDataForPredictions.ts";
//
// const FormPage = () => {
//     const [formData, setFormData] = useState<PredictionFormData>({
//         total_games_played: 0,
//         total_moves: 0,
//         total_wins: 0,
//         total_losses: 0,
//         total_time_played_minutes: 0,
//         gender: '',
//         country: '',
//         game_name: '',
//         age: 15,
//     });
//
//     const handleChange = (field: keyof PredictionFormData, value: string) => {
//         setFormData((prev) => ({ ...prev, [field]: value }));
//     };
//
//     const {mutate:sendData, data:predictionResults} = useSendDataForPredictions(formData)
//
//
//     const handleSubmit = async () => {
//         sendData();
//     };
//
//     return (
//         <Box
//             sx={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 width: '100vw',
//                 height: '100vh',
//                 padding: 3,
//                 backgroundColor: '#121212',
//                 color: 'white',
//             }}
//         >
//             <Typography variant="h4" sx={{ marginBottom: 4, color: 'white' }}>
//                 Player Statistics Form
//             </Typography>
//             <Box
//                 component="form"
//                 sx={{
//                     display: 'flex',
//                     flexDirection: 'column',
//                     gap: 2,
//                     width: '100%',
//                     maxWidth: 400,
//                 }}
//             >
//                 {[
//                     { label: 'Total Games Played', field: 'total_games_played', type: 'number' },
//                     { label: 'Total Moves', field: 'total_moves', type: 'number' },
//                     { label: 'Total Wins', field: 'total_wins', type: 'number' },
//                     { label: 'Total Losses', field: 'total_losses', type: 'number' },
//                     { label: 'Total Time Played (Minutes)', field: 'total_time_played_minutes', type: 'number' },
//                     { label: 'Country', field: 'country', type: 'text' },
//                     { label: 'Game Name', field: 'game_name', type: 'text' },
//                     { label: 'Age', field: 'age', type: 'number' },
//                 ].map(({ label, field, type }) => (
//                     <TextField
//                         key={field}
//                         label={label}
//                         type={type}
//                         value={formData[field as keyof PredictionFormData]}
//                         onChange={(e) => handleChange(field as keyof PredictionFormData, e.target.value)} // Make sure this matches the type
//                         required
//                         sx={{
//                             '& .MuiInputBase-input': { color: 'white' },
//                             '& .MuiInputLabel-root': { color: 'white' },
//                             '& .MuiOutlinedInput-root': {
//                                 '& fieldset': { borderColor: 'white' },
//                                 '&:hover fieldset': { borderColor: 'white' },
//                                 '&.Mui-focused fieldset': { borderColor: 'white' },
//                             },
//                         }}
//                     />
//                 ))}
//
//                 <FormControl fullWidth required>
//                     <InputLabel
//                         sx={{
//                             color: 'white',
//                             '&.Mui-focused': {
//                                 color: 'white', // Keep the label color white on focus
//                             },
//                             '&.MuiInputLabel-shrink': {
//                                 top: '-5px',
//                                 color: 'white',
//                             },
//                             transition: 'top 0.2s ease-in-out',
//                         }}
//                         shrink={formData.gender !== ''}
//                     >
//                         Gender
//                     </InputLabel>
//                     <Select
//                         value={formData.gender}
//                         onChange={(e) => handleChange('gender', e.target.value)}
//                         sx={{
//                             '& .MuiInputBase-input': { color: 'white' },
//                             '& .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
//                             '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
//                             '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'white' },
//                         }}
//                     >
//                         <MenuItem value="Male">Male</MenuItem>
//                         <MenuItem value="Female">Female</MenuItem>
//                         <MenuItem value="Other">Other</MenuItem>
//                     </Select>
//                 </FormControl>
//
//                 <Button
//                     variant="contained"
//                     color="primary"
//                     onClick={handleSubmit}
//                     sx={{
//                         marginTop: 2,
//                         color: '#121212',
//                         '&:hover': { backgroundColor: '#f5f5f5' },
//                     }}
//                 >
//                     Submit
//                 </Button>
//             </Box>
//         </Box>
//     );
// };
//
// export default FormPage;




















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
import PredictionFormData from "../../model/PredictionFormData.ts";
import { useSendDataForPredictions } from "../../hooks/useSendDataForPredictions.ts";
import PredictionResults from "./PredictionResults.tsx";

const FormPage = () => {
    const [formData, setFormData] = useState<PredictionFormData>({
        total_games_played: 0,
        total_moves: 0,
        total_wins: 0,
        total_losses: 0,
        total_time_played_minutes: 0,
        gender: '',
        country: '',
        game_name: '',
        age: 15,
    });

    const handleChange = (field: keyof PredictionFormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const { mutate: sendData, data: predictionResults } = useSendDataForPredictions(formData);

    const handleSubmit = async () => {
        sendData();
    };

    if (predictionResults && Object.keys(predictionResults).length > 0) {
        return <PredictionResults predictions={predictionResults} />;
    }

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
                backgroundColor: '#121212',
                color: 'white',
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
                {[{ label: 'Total Games Played', field: 'total_games_played', type: 'number' },
                    { label: 'Total Moves', field: 'total_moves', type: 'number' },
                    { label: 'Total Wins', field: 'total_wins', type: 'number' },
                    { label: 'Total Losses', field: 'total_losses', type: 'number' },
                    { label: 'Total Time Played (Minutes)', field: 'total_time_played_minutes', type: 'number' },
                    { label: 'Country', field: 'country', type: 'text' },
                    { label: 'Game Name', field: 'game_name', type: 'text' },
                    { label: 'Age', field: 'age', type: 'number' }].map(({ label, field, type }) => (
                    <TextField
                        key={field}
                        label={label}
                        type={type}
                        value={formData[field as keyof PredictionFormData]}
                        onChange={(e) => handleChange(field as keyof PredictionFormData, e.target.value)} // Make sure this matches the type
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
                                top: '-5px',
                                color: 'white',
                            },
                            transition: 'top 0.2s ease-in-out',
                        }}
                        shrink={formData.gender !== ''}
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
