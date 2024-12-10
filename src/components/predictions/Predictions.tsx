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
    Button,
} from "@mui/material";
import { ExpertiseClassification } from "../../model/ExpertiseClassification.ts";
import { useGameNames } from "../../hooks/useGameNames.ts";
import PredictionsTable from "./PredictionsTable.tsx";
import { GamePlayerPrediction } from "../../model/GamePlayerPrediction.ts";
import { getPredictionsGivenSomeFilters } from "../../services/getPredictionsGivenSomeFilters.ts";
import { useQuery } from "@tanstack/react-query";

const Predictions = () => {
    const [expertise, setExpertise] = useState<string>(ExpertiseClassification.NOVICE);
    const [gameName, setGameName] = useState("BattleShip");
    const [playerName, setPlayerName] = useState("");
    const [playerNameChecked, setPlayerNameChecked] = useState(false);
    const [gameNameChecked, setGameNameChecked] = useState(false);
    const [expertiseChecked, setExpertiseChecked] = useState(false);
    const [filterParams, setFilterParams] = useState<Record<string, string>>({});
    const [predictionsToShow, setPredictionsToShow] = useState<GamePlayerPrediction[] | undefined>(undefined);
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

    const fetchFilteredPredictions = async () => {
        const params: Record<string, string> = {};

        if (playerNameChecked && playerName) {
            params.playerName = playerName;
        }
        if (gameNameChecked && gameName) {
            params.gameName = gameName;
        }
        if (expertiseChecked && expertise) {
            params.expertise = expertise;
        }
        setFilterParams(params);
    };

    // React Query hook to fetch filtered predictions when params change
    const { data: filteredPredictions, isFetched: filteredPredictionsFetched } = useQuery({
        queryKey: ['predictions', filterParams],
        queryFn: () => getPredictionsGivenSomeFilters(filterParams),
        enabled: true,
    });

    useEffect(() => {
        if (filteredPredictionsFetched) {
            setPredictionsToShow(filteredPredictions);
            console.log("tried")
        }
    }, [filteredPredictionsFetched]);

    const handleFilterButtonClick = () => {
        fetchFilteredPredictions();
    };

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
                marginTop: 16,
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
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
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
                        label="Player level"
                        sx={{
                            marginLeft: 2,
                            "@media (max-width: 768px)": {
                                marginLeft: 0,
                            },
                        }}
                    />
                </Box>

                {/* Expertise Level Filter */}
                {/*<Box*/}
                {/*    sx={{*/}
                {/*        display: "flex",*/}
                {/*        alignItems: "center",*/}
                {/*        width: "80%",*/}
                {/*        gap: 2,*/}
                {/*        "@media (max-width: 768px)": {*/}
                {/*            flexDirection: "column",*/}
                {/*            width: "100%",*/}
                {/*            gap: 1,*/}
                {/*        },*/}
                {/*    }}*/}
                {/*>*/}
                {/*    <FormControl*/}
                {/*        variant="outlined"*/}
                {/*        sx={{*/}
                {/*            width: "50%",*/}
                {/*            marginLeft: "25%",*/}
                {/*            "@media (max-width: 768px)": {*/}
                {/*                width: "100%",*/}
                {/*                marginLeft: 0,*/}
                {/*            },*/}
                {/*        }}*/}
                {/*    >*/}
                {/*        <Select*/}
                {/*            value={expertise}*/}
                {/*            onChange={(e) => setExpertise(e.target.value)}*/}
                {/*            sx={{*/}
                {/*                backgroundColor: "white",*/}
                {/*                borderColor: "white",*/}
                {/*                "& .MuiOutlinedInput-root": {*/}
                {/*                    "& fieldset": {*/}
                {/*                        borderColor: "#ccc",*/}
                {/*                    },*/}
                {/*                },*/}
                {/*                "&:hover .MuiOutlinedInput-root": {*/}
                {/*                    "& fieldset": {*/}
                {/*                        borderColor: "#888",*/}
                {/*                    },*/}
                {/*                },*/}
                {/*            }}*/}
                {/*        >*/}
                {/*            <MenuItem value={ExpertiseClassification.NOVICE}>Novice</MenuItem>*/}
                {/*            <MenuItem value={ExpertiseClassification.INTERMEDIATE}>Intermediate</MenuItem>*/}
                {/*            <MenuItem value={ExpertiseClassification.EXPERT}>Expert</MenuItem>*/}
                {/*        </Select>*/}
                {/*    </FormControl>*/}
                {/*    <FormControlLabel*/}
                {/*        control={*/}
                {/*            <Checkbox*/}
                {/*                checked={expertiseChecked}*/}
                {/*                onChange={(e) => setExpertiseChecked(e.target.checked)}*/}
                {/*                sx={{*/}
                {/*                    color: "white",*/}
                {/*                    "&.Mui-checked": {*/}
                {/*                        color: "white",*/}
                {/*                    },*/}
                {/*                    "& .MuiSvgIcon-root": {*/}
                {/*                        fill: "white",*/}
                {/*                    },*/}
                {/*                    "&:hover": {*/}
                {/*                        backgroundColor: "transparent",*/}
                {/*                    },*/}
                {/*                }}*/}
                {/*            />*/}
                {/*        }*/}
                {/*        label="Player level"*/}
                {/*        sx={{*/}
                {/*            marginLeft: 2,*/}
                {/*            "@media (max-width: 768px)": {*/}
                {/*                marginLeft: 0,*/}
                {/*            },*/}
                {/*        }}*/}
                {/*    />*/}
                {/*</Box>*/}

                {/* Filter Apply Button */}
                <Button
                    variant="contained"
                    onClick={handleFilterButtonClick}
                    sx={{
                        marginTop: 4,
                        backgroundColor: "#3f51b5",
                        color: "white",
                        "&:hover": {
                            backgroundColor: "#303f9f",
                        },
                    }}
                >
                    Apply Filters
                </Button>
            </Box>

            <Typography
                variant="h4"
                sx={{
                    fontWeight: "bold",
                    marginTop: 6,
                }}
            >
                Predictions
            </Typography>

            <PredictionsTable data={predictionsToShow || mockPredictions}></PredictionsTable>
        </Box>
    );
};

export default Predictions;
