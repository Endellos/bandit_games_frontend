// import {Box, TextField, FormControlLabel, Checkbox, Typography, FormControl, MenuItem, Select} from '@mui/material';
// import {ExpertiseClassification} from "../../model/ExpertiseClassification.ts";
// import React from "react";
//
// const Predictions = () => {
//
//     const [expertise, setExpertise] = React.useState<string>(ExpertiseClassification.NOVICE);
//
//     return (
//
//         <Box
//             sx={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//                 justifyContent: 'flex-start',
//                 width: '100vw',
//                 height: '100vh',
//                 padding: 2,
//                 marginTop: '5%',
//                 // marginLeft: '15%'
//             }}
//         >
//
//             <Typography
//                 variant="h4"
//                 sx={{
//                     fontWeight: 'bold',
//                 }}
//             >
//                 Predictions
//             </Typography>
//
//             {/* Filters Section */}
//             <Box
//                 sx={{
//                     display: 'flex',
//                     flexDirection: 'column',
//                     alignItems: 'center',
//                     gap: 3,
//                     marginTop: 4,
//                     width: '50%'
//                 }}
//             >
//                 {/* Filter 1 */}
//                 <Box
//                     sx={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         width: '80%',
//                         gap: 2,
//                     }}
//                 >
//                     <TextField variant="outlined" sx={{ width: '50%', backgroundColor:'white', borderColor:'white', marginLeft:'25%' }}
//                                placeholder= "Filter by game name"
//                     />
//                     <FormControlLabel
//                         control={<Checkbox />}
//                         label="Game name"
//                         sx={{ marginLeft: 2 }}
//                     />
//                 </Box>
//
//                 {/* Filter 2 */}
//                 <Box
//                     sx={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         width: '80%',
//                         gap: 2,
//                     }}
//                 >
//                     <TextField variant="outlined" sx={{ width: '50%', backgroundColor:'white', borderColor:'white', marginLeft:'25%' }}
//                                placeholder= "Filter by player name"
//                     />
//                     <FormControlLabel
//                         control={<Checkbox />}
//                         label="Player name"
//                         sx={{ marginLeft: 2 }}
//                     />
//                 </Box>
//
//                 {/* Filter 3 */}
//                 <Box
//                     sx={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         width: '80%',
//                         gap: 2,
//                     }}
//                 >
//
//                     <FormControl variant="outlined" sx={{ width: '50%', marginLeft: '25%' }}>
//                         <Select
//                             value={expertise}
//                             onChange={(e) => setExpertise(e.target.value)}
//                             sx={{
//                                 backgroundColor: 'white',
//                                 borderColor: 'white',
//                                 '& .MuiOutlinedInput-root': {
//                                     '& fieldset': {
//                                         borderColor: '#ccc',
//                                     },
//                                 },
//                                 '&:hover .MuiOutlinedInput-root': {
//                                     '& fieldset': {
//                                         borderColor: '#888',
//                                     },
//                                 },
//                             }}
//                         >
//                             <MenuItem value={ExpertiseClassification.NOVICE}>Novice</MenuItem>
//                             <MenuItem value={ExpertiseClassification.INTERMEDIATE}>Intermediate</MenuItem>
//                             <MenuItem value={ExpertiseClassification.EXPERT}>Expert</MenuItem>
//                         </Select>
//                     </FormControl>
//                     <FormControlLabel
//                         control={<Checkbox />}
//                         label="Expertise level"
//                         sx={{ marginLeft: 2 }}
//                     />
//                 </Box>
//
//             </Box>
//
//             {/* Table Section */}
//             <Box sx={{ marginTop: 4, width: '80%' }}>
//                 <Typography variant="h6">Statistics Table</Typography>
//             </Box>
//         </Box>
//     );
// };
//
// export default Predictions;
//
//
//
//
//
//
//
//





















import { Box, TextField, FormControlLabel, Checkbox, Typography, FormControl, MenuItem, Select } from '@mui/material';
import { ExpertiseClassification } from "../../model/ExpertiseClassification.ts";
import React from "react";

const Predictions = () => {
    const [expertise, setExpertise] = React.useState<string>(ExpertiseClassification.NOVICE);

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                width: '100vw',
                height: '100vh',
                padding: 2,
                marginTop: '5%',
            }}
        >
            <Typography
                variant="h4"
                sx={{
                    fontWeight: 'bold',
                }}
            >
                Predictions
            </Typography>

            {/* Filters Section */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 3,
                    marginTop: 4,
                    width: '50%',
                    '@media (max-width: 768px)': {
                        width: '90%',
                    },
                }}
            >
                {/* Filter 1 */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        width: '80%',
                        gap: 2,
                        '@media (max-width: 768px)': {
                            flexDirection: 'column',
                            width: '100%',
                            gap: 1,
                        },
                    }}
                >
                    <TextField
                        variant="outlined"
                        sx={{
                            width: '50%',
                            backgroundColor: 'white',
                            borderColor: 'white',
                            marginLeft: '25%',
                            '@media (max-width: 768px)': {
                                width: '100%',
                                marginLeft: 0,
                            },
                        }}
                        placeholder="Filter by game name"
                    />
                    <FormControlLabel
                        control={<Checkbox />}
                        label="Game name"
                        sx={{
                            marginLeft: 2,
                            '@media (max-width: 768px)': {
                                marginLeft: 0,
                            },
                        }}
                    />
                </Box>

                {/* Filter 2 */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        width: '80%',
                        gap: 2,
                        '@media (max-width: 768px)': {
                            flexDirection: 'column',
                            width: '100%',
                            gap: 1,
                        },
                    }}
                >
                    <TextField
                        variant="outlined"
                        sx={{
                            width: '50%',
                            backgroundColor: 'white',
                            borderColor: 'white',
                            marginLeft: '25%',
                            '@media (max-width: 768px)': {
                                width: '100%',
                                marginLeft: 0,
                            },
                        }}
                        placeholder="Filter by player name"
                    />
                    <FormControlLabel
                        control={<Checkbox />}
                        label="Player name"
                        sx={{
                            marginLeft: 2,
                            '@media (max-width: 768px)': {
                                marginLeft: 0,
                            },
                        }}
                    />
                </Box>

                {/* Filter 3 */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        width: '80%',
                        gap: 2,
                        '@media (max-width: 768px)': {
                            flexDirection: 'column',
                            width: '100%',
                            gap: 1,
                        },
                    }}
                >
                    <FormControl
                        variant="outlined"
                        sx={{
                            width: '50%',
                            marginLeft: '25%',
                            '@media (max-width: 768px)': {
                                width: '100%',
                                marginLeft: 0,
                            },
                        }}
                    >
                        <Select
                            value={expertise}
                            onChange={(e) => setExpertise(e.target.value)}
                            sx={{
                                backgroundColor: 'white',
                                borderColor: 'white',
                                '& .MuiOutlinedInput-root': {
                                    '& fieldset': {
                                        borderColor: '#ccc',
                                    },
                                },
                                '&:hover .MuiOutlinedInput-root': {
                                    '& fieldset': {
                                        borderColor: '#888',
                                    },
                                },
                            }}
                        >
                            <MenuItem value={ExpertiseClassification.NOVICE}>Novice</MenuItem>
                            <MenuItem value={ExpertiseClassification.INTERMEDIATE}>Intermediate</MenuItem>
                            <MenuItem value={ExpertiseClassification.EXPERT}>Expert</MenuItem>
                        </Select>
                    </FormControl>
                    <FormControlLabel
                        control={<Checkbox />}
                        label="Expertise level"
                        sx={{
                            marginLeft: 2,
                            '@media (max-width: 768px)': {
                                marginLeft: 0,
                            },
                        }}
                    />
                </Box>
            </Box>

            {/* Table Section */}
            <Box
                sx={{
                    marginTop: 4,
                    width: '80%',
                    '@media (max-width: 768px)': {
                        width: '90%',
                    },
                }}
            >
                <Typography variant="h6">Statistics Table</Typography>
            </Box>
        </Box>
    );
};

export default Predictions;
