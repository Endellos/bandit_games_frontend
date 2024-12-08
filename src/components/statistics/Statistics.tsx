import { Box, Button, CircularProgress, Typography, TextField, Select, MenuItem, InputLabel, FormControl, Slider } from '@mui/material';
import {useState, useEffect} from 'react';
import { useQuery } from '@tanstack/react-query';
import StatisticsTable from "./StatisticsTable.tsx";
import { downloadCSV } from "../../utils/csvUtils.ts";
import { getAllStatistics } from "../../services/getAllStatistics.ts";
import { Gender } from "../../model/Gender.ts";
import {getStatisticsByGameName} from "../../services/getStatisticsByGameName.ts";

const Statistics = () => {
    const [filter, setFilter] = useState("");
    const [filterValue, setFilterValue] = useState("");
    const [age, setAge] = useState<number>(15);
    const [filterByGameName, setFilterByGameName] = useState(false);

    const { isError, isLoading, data } = useQuery({
        queryKey: ['statistics'],
        queryFn: getAllStatistics,
    });

    let statisticsToShow = data;
    const handleDownload = () => {
        if (data) {
            downloadCSV(data, 'analytics-data.csv');
        }
    };

    const { isLoading: statisticsByGameNameLoading, data: statisticsByGameName, isFetched} = useQuery({
        queryKey: ['statistics-game-name'],
        queryFn: () => getStatisticsByGameName(filterValue),
        enabled: filterByGameName,
    });



    useEffect(() => {
        if (isFetched) {
            setFilterByGameName(false);
        }
    }, [filterByGameName]);


    if(statisticsByGameNameLoading){

        return (
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100vh',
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

    if(statisticsByGameName){
        statisticsToShow = statisticsByGameName;
    }


    const handleApplyFilter = () => {
        switch (filter) {
            case 'gameName':
                setFilterByGameName(true);
                break;
            case 'playerName':
                console.log(2);
                break;
            case 'age':
                console.log(3);
                break;
            case 'gender':
                console.log(4);
                break;
            case 'country':
                console.log(5);
                break;
            default:
                console.log("impossible filter");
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

    const handleAgeChange = (_event: Event, newValue: number | number[]) => {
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
                    height: '100vh',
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
                        marginTop: '10%',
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
                            <FormControl variant="outlined" sx={{ width: 150, marginTop: 2, display:"block", marginLeft: '15%'}}>
                                <InputLabel
                                    sx={{
                                        marginLeft: '35%',
                                        '&.Mui-focused': {
                                            color: 'white',
                                        },
                                        '&.MuiFormLabel-filled': {
                                            color: 'white',
                                        },
                                        '&.MuiFormLabel-shrink': {
                                            color: 'white',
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
                                    backgroundColor: 'white',
                                    '& .MuiInputLabel-root': {
                                        color: 'gray',
                                        textAlign: 'center',
                                        top:'35%',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                    },
                                    '& .MuiInputLabel-root.Mui-focused': {
                                        opacity: 0,
                                    },
                                    '& .MuiInputLabel-root.MuiFormLabel-filled': {
                                        opacity: 0,
                                    },
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            opacity: 0,
                                        },
                                        '&:hover fieldset': {
                                            opacity: 0,
                                        },
                                        '&.Mui-focused fieldset': {
                                            opacity: 0,
                                        },
                                    },
                                    '& .MuiInputBase-input': {
                                        textAlign: 'center',
                                        color: 'black',
                                    },
                                }}
                            />
                        )}
                        <Button variant="contained" sx={{ marginTop: 3 }} onClick={() => handleApplyFilter()} >Apply filter</Button>
                        <Button variant="contained" sx={{ marginTop: 3, marginLeft:2 }} onClick={() => handleHideFilterChange()} >Hide Filter</Button>
                    </Box>
                )}

                <StatisticsTable data={mockData} />
            </Box>
        )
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
                    marginTop: '10%',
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
                                sx={{ width: 100,
                                    marginTop: 2,
                                    backgroundColor: 'white',
                                    borderColor: 'white'}}
                            />
                        </Box>
                    )}
                    {filter === 'gender' && (
                        <FormControl variant="outlined" sx={{ width: 150, marginTop: 2, display:"block", marginLeft: '15%'}}>
                            <InputLabel
                                sx={{
                                    marginLeft: '35%',
                                    '&.Mui-focused': {
                                        color: 'white',
                                    },
                                    '&.MuiFormLabel-filled': {
                                        color: 'white',
                                    },
                                    '&.MuiFormLabel-shrink': {
                                        color: 'white',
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
                                backgroundColor: 'white',
                                '& .MuiInputLabel-root': {
                                    color: 'gray',
                                    textAlign: 'center',
                                    top:'35%',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                },
                                '& .MuiInputLabel-root.Mui-focused': {
                                    opacity: 0,
                                },
                                '& .MuiInputLabel-root.MuiFormLabel-filled': {
                                    opacity: 0,
                                },
                                '& .MuiOutlinedInput-root': {
                                    '& fieldset': {
                                        opacity: 0,
                                    },
                                    '&:hover fieldset': {
                                        opacity: 0,
                                    },
                                    '&.Mui-focused fieldset': {
                                        opacity: 0,
                                    },
                                },
                                '& .MuiInputBase-input': {
                                    textAlign: 'center',
                                    color: 'black',
                                },
                            }}
                        />
                    )}
                    <Button variant="contained" sx={{ marginTop: 3 }} onClick={() => handleApplyFilter()} >Apply filter</Button>
                    <Button variant="contained" sx={{ marginTop: 3, marginLeft:2 }} onClick={() => handleHideFilterChange()} >Hide Filter</Button>
                </Box>
            )}

            <StatisticsTable data={statisticsToShow} />
        </Box>
    )
};

export default Statistics;
