// import { Box, TextField, FormControlLabel, Checkbox, Typography, FormControl, MenuItem, Select } from '@mui/material';
// import { ExpertiseClassification } from "../../model/ExpertiseClassification.ts";
// import React, {useState} from "react";
// import {useGameNames} from "../../hooks/useGameNames.ts";
// import PredictionsTable from "./PredictionsTable.tsx";
//
// const Predictions = () => {
//     const [expertise, setExpertise] = React.useState<string>(ExpertiseClassification.NOVICE);
//     const [gameName, setGameName] = useState("BattleShip");
//     const { data: gameNames } = useGameNames();
//     const mockPredictions = [
//         {
//             playerName: "JohnDoe",
//             gameName: "BattleShip",
//             churn: 0.2,
//             gameEngagement: 0.85,
//             winProbability: 0.65,
//             expertiseClassification: ExpertiseClassification.NOVICE,
//         },
//         {
//             playerName: "JaneSmith",
//             gameName: "ChessMaster",
//             churn: 0.1,
//             gameEngagement: 0.95,
//             winProbability: 0.8,
//             expertiseClassification: ExpertiseClassification.INTERMEDIATE,
//         },
//         {
//             playerName: "GamerGuy99",
//             gameName: "SpaceAdventures",
//             churn: 0.5,
//             gameEngagement: 0.6,
//             winProbability: 0.4,
//             expertiseClassification: ExpertiseClassification.EXPERT,
//         },
//     ];
//
//     return (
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
//             }}
//         >
//             <Typography
//                 variant="h4"
//                 sx={{
//                     fontWeight: 'bold',
//                 }}
//             >
//                 Filter by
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
//                     width: '50%',
//                     '@media (max-width: 768px)': {
//                         width: '90%',
//                     },
//                 }}
//             >
//                 <Box
//                     sx={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         width: '80%',
//                         gap: 2,
//                         '@media (max-width: 768px)': {
//                             flexDirection: 'column',
//                             width: '100%',
//                             gap: 1,
//                         },
//                     }}
//                 >
//
//                     <FormControl
//                         variant="outlined"
//                         sx={{
//                             width: '50%',
//                             marginLeft: '25%',
//                             '@media (max-width: 768px)': {
//                                 width: '100%',
//                                 marginLeft: 0,
//                             },
//                         }}
//                     >
//                         <Select
//                             value={gameName}
//                             onChange={(e) => setGameName(e.target.value)}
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
//
//                             {gameNames?.map((gameName) => (
//                                 <MenuItem key={gameName} value={gameName}>
//                                     {gameName}
//                                 </MenuItem>
//                             ))}
//
//                         </Select>
//                     </FormControl>
//                     <FormControlLabel
//                         control={
//                             <Checkbox
//                                 sx={{
//                                     color: 'white',
//                                     '&.Mui-checked': {
//                                         color: 'white',
//                                     },
//                                     '& .MuiSvgIcon-root': {
//                                         fill: 'white',
//                                     },
//                                     '&:hover': {
//                                         backgroundColor: 'transparent',
//                                     },
//                                 }}
//                             />
//                         }
//                         label="Game name"
//                         sx={{
//                             marginLeft: 2,
//                             '@media (max-width: 768px)': {
//                                 marginLeft: 0,
//                             },
//                         }}
//                     />
//                 </Box>
//
//                 <Box
//                     sx={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         width: '80%',
//                         gap: 2,
//                         '@media (max-width: 768px)': {
//                             flexDirection: 'column',
//                             width: '100%',
//                             gap: 1,
//                         },
//                     }}
//                 >
//                     <TextField
//                         variant="outlined"
//                         sx={{
//                             width: '50%',
//                             backgroundColor: 'white',
//                             borderColor: 'white',
//                             marginLeft: '25%',
//                             '@media (max-width: 768px)': {
//                                 width: '100%',
//                                 marginLeft: 0,
//                             },
//                         }}
//                         placeholder="Filter by player name"
//                     />
//
//                     <FormControlLabel
//                         control={
//                             <Checkbox
//                                 sx={{
//                                     color: 'white',
//                                     '&.Mui-checked': {
//                                         color: 'white',
//                                     },
//                                     '& .MuiSvgIcon-root': {
//                                         fill: 'white',
//                                     },
//                                     '&:hover': {
//                                         backgroundColor: 'transparent',
//                                     },
//                                 }}
//                             />
//                         }
//                         label="Player name"
//                         sx={{
//                             marginLeft: 2,
//                             '@media (max-width: 768px)': {
//                                 marginLeft: 0,
//                             },
//                         }}
//                     />
//                 </Box>
//
//                 <Box
//                     sx={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         width: '80%',
//                         gap: 2,
//                         '@media (max-width: 768px)': {
//                             flexDirection: 'column',
//                             width: '100%',
//                             gap: 1,
//                         },
//                     }}
//                 >
//                     <FormControl
//                         variant="outlined"
//                         sx={{
//                             width: '50%',
//                             marginLeft: '25%',
//                             '@media (max-width: 768px)': {
//                                 width: '100%',
//                                 marginLeft: 0,
//                             },
//                         }}
//                     >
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
//                         control={
//                             <Checkbox
//                                 sx={{
//                                     color: 'white',
//                                     '&.Mui-checked': {
//                                         color: 'white',
//                                     },
//                                     '& .MuiSvgIcon-root': {
//                                         fill: 'white',
//                                     },
//                                     '&:hover': {
//                                         backgroundColor: 'transparent',
//                                     },
//                                 }}
//                             />
//                         }
//                         label="Expertise level"
//                         sx={{
//                             marginLeft: 2,
//                             '@media (max-width: 768px)': {
//                                 marginLeft: 0,
//                             },
//                         }}
//                     />
//                 </Box>
//             </Box>
//
//             <Box
//                 sx={{
//                     marginTop: 4,
//                     display: 'flex', // Enables flexbox
//                     justifyContent: 'center', // Centers horizontally
//                     alignItems: 'center', // Centers vertically if needed
//                     width: '80%', // Ensures the box spans the full width
//                     '@media (max-width: 768px)': {
//                         width: '90%',
//                     },
//                 }}
//             >
//             </Box>
//
//             <Typography
//                 variant="h4"
//                 sx={{
//                     fontWeight: 'bold',
//                     marginTop: 2
//                 }}
//             >
//                 Predictions
//             </Typography>
//             <PredictionsTable data={mockPredictions}></PredictionsTable>
//         </Box>
//     );
// };
//
// export default Predictions;




























import { useState, useEffect } from "react";
import {
    Box,
    TextField,
    FormControlLabel,
    Checkbox,
    Typography,
    FormControl,
    MenuItem,
    Select,
} from "@mui/material";
import { ExpertiseClassification } from "../../model/ExpertiseClassification.ts";
import { useGameNames } from "../../hooks/useGameNames.ts";
import PredictionsTable from "./PredictionsTable.tsx";

const Predictions = () => {
    const [expertise, setExpertise] = useState<string>(ExpertiseClassification.NOVICE);
    const [gameName, setGameName] = useState("BattleShip");
    const [playerNameChecked, setPlayerNameChecked] = useState(false);
    const [gameNameChecked, setGameNameChecked] = useState(false);
    const [expertiseChecked, setExpertiseChecked] = useState(false);
    const { data: gameNames } = useGameNames();

    const mockPredictions = [
        {
            playerName: "JohnDoe",
            gameName: "BattleShip",
            churn: 0.2,
            gameEngagement: 0.85,
            winProbability: 0.65,
            expertiseClassification: ExpertiseClassification.NOVICE,
        },
        {
            playerName: "JaneSmith",
            gameName: "ChessMaster",
            churn: 0.1,
            gameEngagement: 0.95,
            winProbability: 0.8,
            expertiseClassification: ExpertiseClassification.INTERMEDIATE,
        },
        {
            playerName: "GamerGuy99",
            gameName: "SpaceAdventures",
            churn: 0.5,
            gameEngagement: 0.6,
            winProbability: 0.4,
            expertiseClassification: ExpertiseClassification.EXPERT,
        },
    ];
    useEffect(() => {
        if (playerNameChecked) {
            console.log("look for player name");
        }
    }, [playerNameChecked]);

    useEffect(() => {
        if (gameNameChecked) {
            console.log("look for game name");
        }
    }, [gameNameChecked]);

    useEffect(() => {
        if (expertiseChecked) {
            console.log("look for expertise level");
        }
    }, [expertiseChecked]);

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-start",
                width: "100vw",
                height: "100vh",
                padding: 2,
                marginTop: "5%",
            }}
        >
            <Typography
                variant="h4"
                sx={{
                    fontWeight: "bold",
                }}
            >
                Filter by
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 3,
                    marginTop: 4,
                    width: "50%",
                    "@media (max-width: 768px)": {
                        width: "90%",
                    },
                }}
            >
                {/* Game Name Filter */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        width: "80%",
                        gap: 2,
                        "@media (max-width: 768px)": {
                            flexDirection: "column",
                            width: "100%",
                            gap: 1,
                        },
                    }}
                >
                    <FormControl
                        variant="outlined"
                        sx={{
                            width: "50%",
                            marginLeft: "25%",
                            "@media (max-width: 768px)": {
                                width: "100%",
                                marginLeft: 0,
                            },
                        }}
                    >
                        <Select
                            value={gameName}
                            onChange={(e) => setGameName(e.target.value)}
                            sx={{
                                backgroundColor: "white",
                                borderColor: "white",
                                "& .MuiOutlinedInput-root": {
                                    "& fieldset": {
                                        borderColor: "#ccc",
                                    },
                                },
                                "&:hover .MuiOutlinedInput-root": {
                                    "& fieldset": {
                                        borderColor: "#888",
                                    },
                                },
                            }}
                        >
                            {gameNames?.map((gameName) => (
                                <MenuItem key={gameName} value={gameName}>
                                    {gameName}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={gameNameChecked}
                                onChange={(e) => setGameNameChecked(e.target.checked)}
                                sx={{
                                    color: "white",
                                    "&.Mui-checked": {
                                        color: "white",
                                    },
                                    "& .MuiSvgIcon-root": {
                                        fill: "white",
                                    },
                                    "&:hover": {
                                        backgroundColor: "transparent",
                                    },
                                }}
                            />
                        }
                        label="Game name"
                        sx={{
                            marginLeft: 2,
                            "@media (max-width: 768px)": {
                                marginLeft: 0,
                            },
                        }}
                    />
                </Box>

                {/* Player Name Filter */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        width: "80%",
                        gap: 2,
                        "@media (max-width: 768px)": {
                            flexDirection: "column",
                            width: "100%",
                            gap: 1,
                        },
                    }}
                >
                    <TextField
                        variant="outlined"
                        sx={{
                            width: "50%",
                            backgroundColor: "white",
                            borderColor: "white",
                            marginLeft: "25%",
                            "@media (max-width: 768px)": {
                                width: "100%",
                                marginLeft: 0,
                            },
                        }}
                        placeholder="Filter by player name"
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={playerNameChecked}
                                onChange={(e) => setPlayerNameChecked(e.target.checked)}
                                sx={{
                                    color: "white",
                                    "&.Mui-checked": {
                                        color: "white",
                                    },
                                    "& .MuiSvgIcon-root": {
                                        fill: "white",
                                    },
                                    "&:hover": {
                                        backgroundColor: "transparent",
                                    },
                                }}
                            />
                        }
                        label="Player name"
                        sx={{
                            marginLeft: 2,
                            "@media (max-width: 768px)": {
                                marginLeft: 0,
                            },
                        }}
                    />
                </Box>

                {/* Expertise Level Filter */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        width: "80%",
                        gap: 2,
                        "@media (max-width: 768px)": {
                            flexDirection: "column",
                            width: "100%",
                            gap: 1,
                        },
                    }}
                >
                    <FormControl
                        variant="outlined"
                        sx={{
                            width: "50%",
                            marginLeft: "25%",
                            "@media (max-width: 768px)": {
                                width: "100%",
                                marginLeft: 0,
                            },
                        }}
                    >
                        <Select
                            value={expertise}
                            onChange={(e) => setExpertise(e.target.value)}
                            sx={{
                                backgroundColor: "white",
                                borderColor: "white",
                                "& .MuiOutlinedInput-root": {
                                    "& fieldset": {
                                        borderColor: "#ccc",
                                    },
                                },
                                "&:hover .MuiOutlinedInput-root": {
                                    "& fieldset": {
                                        borderColor: "#888",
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
                        control={
                            <Checkbox
                                checked={expertiseChecked}
                                onChange={(e) => setExpertiseChecked(e.target.checked)}
                                sx={{
                                    color: "white",
                                    "&.Mui-checked": {
                                        color: "white",
                                    },
                                    "& .MuiSvgIcon-root": {
                                        fill: "white",
                                    },
                                    "&:hover": {
                                        backgroundColor: "transparent",
                                    },
                                }}
                            />
                        }
                        label="Expertise level"
                        sx={{
                            marginLeft: 2,
                            "@media (max-width: 768px)": {
                                marginLeft: 0,
                            },
                        }}
                    />
                </Box>
            </Box>

            <Typography
                variant="h4"
                sx={{
                    fontWeight: "bold",
                    marginTop: 2,
                }}
            >
                Predictions
            </Typography>
            <PredictionsTable data={mockPredictions}></PredictionsTable>
        </Box>
    );
};

export default Predictions;

