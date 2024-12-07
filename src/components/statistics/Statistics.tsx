import { Box, Button, CircularProgress, Typography, TextField, Select, MenuItem, InputLabel, FormControl, Slider } from '@mui/material';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import StatisticsTable from "./StatisticsTable.tsx";
import { downloadCSV } from "../../utils/csvUtils.ts";
import { getAllStatistics } from "../../services/getAllStatistics.ts";
import { Gender } from "../../model/Gender.ts";

const Statistics = () => {
    const [filter, setFilter] = useState("");
    const [filterValue, setFilterValue] = useState("");
    const [age, setAge] = useState<number>(15);


    const { isError, isLoading, data } = useQuery({
        queryKey: ['statistics'],
        queryFn: getAllStatistics,
    });

    const handleDownload = () => {
        if (data) {
            downloadCSV(data, 'analytics-data.csv');
        }
    };

    const handleFilterChange = (filterType: string) => {
        setFilter(filterType);
        setFilterValue("");
    };

    const handleHideFilterChange = () =>{

        setFilter("");
        setFilterValue("");
    }

    const handleAgeChange = (event: Event, newValue: number | number[]) => {
        setAge(newValue as number);
    };

    if (isLoading) {
        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100vh', // Make the loading state occupy the full height of the viewport
                    padding: 2,
                    width: '100vw'
                }}
            >
                <CircularProgress size={50} sx={{ marginBottom: 2 }} /> {/* Circular spinner */}
                <Typography variant="h6" color="white">
                    Loading statistics, please wait...
                </Typography>
            </Box>
        );
    }

    if (isError) {
        const mockData = [
            {
                playerName: 'Player One',
                gameName: 'Game A',
                totalGamesPlayed: 50,
                wins: 30,
                loses: 20,
                winLoseRatio: 1.5,
                totalTimePlayed: "10 hours",
                highestScore: 1500,
                totalNumberOfMoves: 3000,
                age: 28,
                country: 'USA',
                gender: Gender.FEMALE
            },
            {
                playerName: 'Player Two',
                gameName: 'Game B',
                totalGamesPlayed: 60,
                wins: 40,
                loses: 20,
                winLoseRatio: 2.0,
                totalTimePlayed: "15 hours",
                highestScore: 1800,
                totalNumberOfMoves: 3500,
                age: 22,
                country: 'Canada',
                gender: Gender.MALE
            }
        ];

        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    width: '100vw',
                    height: '100vh',
                    padding: 0,
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 2,
                        flexWrap: 'wrap',
                        marginTop: '10%', // Use percentage to control vertical spacing from top
                    }}
                >
                    <Button variant="contained" onClick={() => handleFilterChange('gameName')}>Game Name</Button>
                    <Button variant="contained" onClick={() => handleFilterChange('playerName')}>Player Name</Button>
                    <Button variant="contained" onClick={() => handleFilterChange('age')}>Age</Button>
                    <Button variant="contained" onClick={() => handleFilterChange('gender')}>Gender</Button>
                    <Button variant="contained" onClick={() => handleFilterChange('country')}>Country</Button>

                    <Button variant="contained" onClick={handleDownload}>
                        Download CSV
                    </Button>
                </Box>

                {filter && (
                    <Box sx={{ marginTop: 2, textAlign: 'center' }}>
                        <Typography variant="h6">{`Filtering by ${filter.charAt(0).toUpperCase() + filter.slice(1)}`}</Typography>
                        {filter === 'age' && (
                            <Box>
                                <Slider
                                    value={age}
                                    onChange={handleAgeChange}
                                    valueLabelDisplay="auto"
                                    min={0}
                                    max={100}
                                    sx={{ marginTop: 2, backgroundColor: 'white', borderColor: 'white' }}
                                />
                                <TextField
                                    type="number"
                                    value={age}
                                    onChange={(e) => setAge(Number(e.target.value))}
                                    variant="outlined"
                                    sx={{ width: 100, marginTop: 2, backgroundColor: 'white', borderColor: 'white'}}
                                />
                            </Box>
                        )}
                        {filter === 'gender' && (
                            <FormControl variant="outlined" sx={{ width: 200, marginTop: 2, display:"block"}}>
                                <InputLabel
                                    sx={{
                                        marginLeft: '25%',
                                        '&.Mui-focused': {
                                            color: 'white',
                                        },
                                        '&.MuiFormLabel-filled': {
                                            color: 'white', // Keep the label white when the Select is filled
                                        },
                                        '&.MuiFormLabel-shrink': {
                                            color: 'white', // Keep the label white when it shrinks
                                        },
                                    }}
                                >
                                    Gender
                                </InputLabel>
                                <Select
                                    value={filterValue}
                                    onChange={(e) => setFilterValue(e.target.value)}
                                    label="Gender"
                                    sx={{
                                        width: 200,
                                        marginTop: 2,
                                        backgroundColor: 'white',
                                        borderColor: 'white',
                                        '& .MuiOutlinedInput-root': {
                                            '& fieldset': {
                                                borderColor: 'white',
                                            },
                                            '&:hover fieldset': {
                                                borderColor: 'white',
                                            },
                                            '&.Mui-focused fieldset': {
                                                borderColor: 'white',
                                            },
                                        },
                                        '&.Mui-focused': {
                                            backgroundColor: 'white',
                                        },
                                    }}
                                >
                                    <MenuItem value={Gender.MALE}>Male</MenuItem>
                                    <MenuItem value={Gender.FEMALE}>Female</MenuItem>
                                </Select>
                            </FormControl>

                        )}
                        {filter !== 'age' && filter !== 'gender' && (
                            <TextField
                                label={filter.charAt(0).toUpperCase() + filter.slice(1)}
                                value={filterValue}
                                onChange={(e) => setFilterValue(e.target.value)}
                                variant="outlined"
                                fullWidth
                                sx={{
                                    marginTop: 2,
                                    backgroundColor:'white',
                                    '& .MuiInputLabel-root.MuiFormLabel-filled': {
                                        opacity: 0, // Hide label when input is filled
                                    },
                                    '& .MuiInputLabel-root': {
                                        color: 'gray', // Label color
                                    },
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            opacity: 0, // Completely hide label when focused
                                        },
                                        '&:hover fieldset': {
                                            opacity: 0, // Completely hide label when focused
                                        },
                                        '&.Mui-focused fieldset': {
                                            opacity: 0, // Completely hide label when focused
                                        },
                                    },
                                    '& .MuiInputLabel-root.Mui-focused': {
                                        opacity: 0, // Completely hide label when focused
                                    },
                                }}
                            />
                        )}
                        <Button variant="contained" sx={{ marginTop: 3 }} onClick={() => handleHideFilterChange()} >Stop filtering</Button>
                    </Box>
                )}

                <StatisticsTable data={mockData} />
            </Box>
        );
    }




    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                width: '100vw',
                height: '100vh',
                padding: 0,
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 2,
                    flexWrap: 'wrap',
                    marginTop: '10%', // Use percentage to control vertical spacing from top
                }}
            >
                <Button variant="contained" onClick={() => handleFilterChange('gameName')}>Game Name</Button>
                <Button variant="contained" onClick={() => handleFilterChange('playerName')}>Player Name</Button>
                <Button variant="contained" onClick={() => handleFilterChange('age')}>Age</Button>
                <Button variant="contained" onClick={() => handleFilterChange('gender')}>Gender</Button>
                <Button variant="contained" onClick={() => handleFilterChange('country')}>Country</Button>

                <Button variant="contained" onClick={handleDownload}>
                    Download CSV
                </Button>
            </Box>

            {filter && (
                <Box sx={{ marginTop: 2, textAlign: 'center' }}>
                    <Typography variant="h6">{`Filtering by ${filter.charAt(0).toUpperCase() + filter.slice(1)}`}</Typography>
                    {filter === 'age' && (
                        <Box>
                            <Slider
                                value={age}
                                onChange={handleAgeChange}
                                valueLabelDisplay="auto"
                                min={0}
                                max={100}
                                sx={{ marginTop: 2, backgroundColor: 'white', borderColor: 'white' }}
                            />
                            <TextField
                                type="number"
                                value={age}
                                onChange={(e) => setAge(Number(e.target.value))}
                                variant="outlined"
                                sx={{ width: 100, marginTop: 2, backgroundColor: 'white', borderColor: 'white'}}
                            />
                        </Box>
                    )}
                    {filter === 'gender' && (
                        <FormControl variant="outlined" sx={{ width: 200, marginTop: 2, display:"block"}}>
                            <InputLabel
                                sx={{
                                    marginLeft: '25%',
                                    '&.Mui-focused': {
                                        color: 'white',
                                    },
                                    '&.MuiFormLabel-filled': {
                                        color: 'white', // Keep the label white when the Select is filled
                                    },
                                    '&.MuiFormLabel-shrink': {
                                        color: 'white', // Keep the label white when it shrinks
                                    },
                                }}
                            >
                                Gender
                            </InputLabel>
                            <Select
                                value={filterValue}
                                onChange={(e) => setFilterValue(e.target.value)}
                                label="Gender"
                                sx={{
                                    width: 200,
                                    marginTop: 2,
                                    backgroundColor: 'white',
                                    borderColor: 'white',
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            borderColor: 'white',
                                        },
                                        '&:hover fieldset': {
                                            borderColor: 'white',
                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: 'white',
                                        },
                                    },
                                    '&.Mui-focused': {
                                        backgroundColor: 'white',
                                    },
                                }}
                            >
                                <MenuItem value={Gender.MALE}>Male</MenuItem>
                                <MenuItem value={Gender.FEMALE}>Female</MenuItem>
                            </Select>
                        </FormControl>

                    )}
                    {filter !== 'age' && filter !== 'gender' && (
                        <TextField
                            label={filter.charAt(0).toUpperCase() + filter.slice(1)}
                            value={filterValue}
                            onChange={(e) => setFilterValue(e.target.value)}
                            variant="outlined"
                            fullWidth
                            sx={{
                                marginTop: 2,
                                backgroundColor:'white',
                                '& .MuiInputLabel-root.MuiFormLabel-filled': {
                                    opacity: 0, // Hide label when input is filled
                                },
                                '& .MuiInputLabel-root': {
                                    color: 'gray', // Label color
                                },
                                '& .MuiOutlinedInput-root': {
                                    '& fieldset': {
                                        opacity: 0, // Completely hide label when focused
                                    },
                                    '&:hover fieldset': {
                                        opacity: 0, // Completely hide label when focused
                                    },
                                    '&.Mui-focused fieldset': {
                                        opacity: 0, // Completely hide label when focused
                                    },
                                },
                                '& .MuiInputLabel-root.Mui-focused': {
                                    opacity: 0, // Completely hide label when focused
                                },
                            }}
                        />
                    )}
                    <Button variant="contained" sx={{ marginTop: 3 }} onClick={() => handleHideFilterChange()} >Stop filtering</Button>
                </Box>
            )}

            <StatisticsTable data={data} />
        </Box>
    );
};

export default Statistics;












