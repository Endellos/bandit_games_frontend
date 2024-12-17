import {Box, Button, FormControl, InputLabel, MenuItem, Select, Slider, TextField, Typography} from '@mui/material';
import {useEffect, useState} from 'react';
import {useQuery} from '@tanstack/react-query';
import StatisticsTable from "./StatisticsTable.tsx";
import {downloadCSV} from "../../utils/csvUtils.ts";
import {getAllStatistics} from "../../services/getAllStatistics.ts";
import {Gender} from "../../model/Gender.ts";
import {getStatisticsByGameName} from "../../services/getStatisticsByGameName.ts";
import {getStatisticsByPlayerName} from "../../services/getStatisticsByPlayerName.ts";
import {getStatisticsByAge} from "../../services/getStatisticsByAge.ts";
import {getStatisticsByGender} from "../../services/getStatisticsByGender.ts";
import {PlayerGameStatistic} from "../../model/PlayerGameStatistic.ts";
import {getStatisticsByCountry} from "../../services/getStatisticsByCountry.ts";
import StatisticsLoadingData from "./StatisticsLoadingData.tsx";
import {useGameNames} from "../../hooks/useGameNames.ts";

const StatisticsPage = () => {

    const [filter, setFilter] = useState("");
    const [filterValue, setFilterValue] = useState("");
    const [age, setAge] = useState<number>(15);
    const [statisticsToShow, setStatisticsToShow] = useState<PlayerGameStatistic[] | undefined>(undefined);
    const [filterByGameName, setFilterByGameName] = useState(false);
    const [filterByPlayerName, setFilterByPlayerName] = useState(false);
    const [filterByAge, setFilterByAge] = useState(false);
    const [filterByGender, setFilterByGender] = useState(false);
    const [filterByCountry, setFilterByCountry] = useState(false);
    const filterGameNameText = "gameName";
    const filterPlayerNameText = "playerName";
    const filterAgeText = "age";
    const filterGenderText = "gender";
    const filterCountryText = "country";
    const defaultFilterGameName = "BattleShip";
    const defaultFilterGender = Gender.MALE;

    const {data: gameNames} = useGameNames();

    const {isError, isLoading, isSuccess, data} = useQuery({
        queryKey: ['statistics'],
        queryFn: getAllStatistics,
        enabled: filter === "",
    });

    const handleDownload = () => {
        if (data) {
            downloadCSV(data, 'analytics-data.csv');
        }
    };

    const {
        isLoading: statisticsByGameNameLoading,
        data: statisticsByGameName,
        isFetched: statisticsByGameNameFetched
    } = useQuery({
        queryKey: ['statistics-game-name'],
        queryFn: () => getStatisticsByGameName(filterValue),
        enabled: filterByGameName,
    });

    const {
        isLoading: statisticsByPlayerNameLoading,
        data: statisticsByPlayerName,
        isFetched: statisticsByPlayerNameFetched
    } = useQuery({
        queryKey: ['statistics-player-name'],
        queryFn: () => getStatisticsByPlayerName(filterValue),
        enabled: filterByPlayerName,
    });

    const {isLoading: statisticsByAgeLoading, data: statisticsByAge, isFetched: statisticsByAgeFetched} = useQuery({
        queryKey: ['statistics-age'],
        queryFn: () => getStatisticsByAge(age),
        enabled: filterByAge
    });

    const {
        isLoading: statisticsByGenderLoading,
        data: statisticsByGender,
        isFetched: statisticsByGenderFetched
    } = useQuery({
        queryKey: ['statistics-gender'],
        queryFn: () => getStatisticsByGender(filterValue),
        enabled: filterByGender
    });

    const {
        isLoading: statisticsByCountryLoading,
        data: statisticsByCountry,
        isFetched: statisticsByCountryFetched
    } = useQuery({
        queryKey: ['statistics-country'],
        queryFn: () => getStatisticsByCountry(filterValue),
        enabled: filterByCountry
    });


    useEffect(() => {
        if (statisticsByGameNameFetched) {
            setFilterByGameName(false);
        }
    }, [statisticsByGameNameFetched, filterByGameName]);

    useEffect(() => {
        if (statisticsByPlayerNameFetched) {
            setFilterByPlayerName(false);
        }
    }, [statisticsByPlayerNameFetched, filterByPlayerName]);

    useEffect(() => {
        if (statisticsByAgeFetched) {
            setFilterByAge(false);
        }
    }, [statisticsByAgeFetched, filterByAge]);

    useEffect(() => {
        if (statisticsByGenderFetched) {
            setFilterByGender(false);
        }
    }, [statisticsByGenderFetched, filterByGender]);

    useEffect(() => {
        if (statisticsByCountryFetched) {
            setFilterByCountry(false);
        }
    }, [statisticsByCountryFetched, filterByCountry]);


    if (statisticsByGameNameLoading) {

        return (
            <StatisticsLoadingData message={" by game name"}></StatisticsLoadingData>
        );
    }

    if (statisticsByPlayerNameLoading) {

        return (
            <StatisticsLoadingData message={" by player name"}></StatisticsLoadingData>
        );
    }

    if (statisticsByAgeLoading) {

        return (
            <StatisticsLoadingData message={" by age"}></StatisticsLoadingData>
        );
    }


    if (statisticsByGenderLoading) {

        return (
            <StatisticsLoadingData message={" by gender"}></StatisticsLoadingData>
        );
    }

    if (statisticsByCountryLoading) {

        return (
            <StatisticsLoadingData message={" by country"}></StatisticsLoadingData>
        );
    }


    if (statisticsByGameName) {
        setStatisticsToShow(statisticsByGameName);
    }

    if (statisticsByPlayerName) {
        setStatisticsToShow(statisticsByPlayerName);
    }

    if (statisticsByAge) {
        setStatisticsToShow(statisticsByAge);
    }

    if (statisticsByGender) {
        setStatisticsToShow(statisticsByGender);
    }

    if (statisticsByCountry) {
        setStatisticsToShow(statisticsByCountry);
    }


    const handleApplyFilter = () => {
        switch (filter) {
            case filterGameNameText:
                setFilterValueToDefaultValueIfNeeded(filterGameNameText);
                setFilterByGameName(true);
                break;
            case filterPlayerNameText:
                setFilterByPlayerName(true);
                break;
            case filterAgeText:
                setFilterByAge(true);
                break;
            case filterGenderText:
                setFilterValueToDefaultValueIfNeeded(filterGenderText);
                setFilterByGender(true);
                break;
            case filterCountryText:
                setFilterByCountry(true);
                break;
            default:
                console.log("impossible filter");
        }
    };

    const setFilterValueToDefaultValueIfNeeded = (filterText: string) => {

        if (filterText === filterGameNameText && filterValue === "") {
            setFilterValue(defaultFilterGameName);
        }

        if (filterText === filterGenderText && filterValue === "") {
            setFilterValue(defaultFilterGender);
        }
    }

    const handleFilterChange = (filterType: string) => {
        setFilter(filterType);
        setFilterValue("");
    };

    const handleHideFilterChange = () => {

        setFilter("");
        setFilterValue("");
    }

    const handleAgeChange = (_event: Event, newValue: number | number[]) => {
        setAge(newValue as number);
    };

    if (isLoading) {
        return (
            <StatisticsLoadingData message={""}></StatisticsLoadingData>
        );
    }

    if (isSuccess) {
        setStatisticsToShow(data);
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
                <Typography
                    variant="h4" // Makes the header larger
                    sx={{
                        marginTop: 16, // Adds spacing from the top of the container
                    }}
                >
                    Filter By
                </Typography>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 2,
                        flexWrap: 'wrap',
                        marginTop: 3,
                    }}
                >
                    <Button variant="contained" onClick={() => handleFilterChange(filterGameNameText)}>Game
                        Name</Button>
                    <Button variant="contained" onClick={() => handleFilterChange(filterPlayerNameText)}>Player
                        Name</Button>
                    <Button variant="contained" onClick={() => handleFilterChange(filterAgeText)}>Age</Button>
                    <Button variant="contained" onClick={() => handleFilterChange(filterGenderText)}>Gender</Button>
                    <Button variant="contained" onClick={() => handleFilterChange(filterCountryText)}>Country</Button>

                    <Button variant="contained" onClick={handleDownload}>
                        Download CSV
                    </Button>
                </Box>

                {filter && (
                    <Box sx={{marginTop: 2, textAlign: 'center'}}>
                        <Typography
                            variant="h6">{`Filtering by ${filter.charAt(0).toUpperCase() + filter.slice(1)}`}</Typography>
                        {filter === 'age' && (
                            <Box>
                                <Slider
                                    value={age}
                                    onChange={handleAgeChange}
                                    valueLabelDisplay="auto"
                                    min={0}
                                    max={100}
                                    sx={{marginTop: 2, backgroundColor: 'white', borderColor: 'white'}}
                                />
                                <TextField
                                    type="number"
                                    value={age}
                                    onChange={(e) => setAge(Number(e.target.value))}
                                    variant="outlined"
                                    sx={{width: 100, marginTop: 2, backgroundColor: 'white', borderColor: 'white'}}
                                />
                            </Box>
                        )}
                        {filter === 'gender' && (
                            <FormControl variant="outlined"
                                         sx={{width: 150, marginTop: 2, display: "block", marginLeft: '15%'}}>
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
                                    value={filterValue || defaultFilterGender}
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


                        {filter === 'gameName' && (
                            <FormControl variant="outlined"
                                         sx={{width: 150, marginTop: 2, display: "block", marginLeft: '15%'}}>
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
                                    Game name
                                </InputLabel>

                                <Select
                                    value={filterValue || defaultFilterGameName}
                                    onChange={(e) => setFilterValue(e.target.value)}
                                    label="Game name"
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
                                    {gameNames?.map((gameName) => (
                                        <MenuItem key={gameName} value={gameName}>
                                            {gameName}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>

                        )}


                        {filter !== 'age' && filter !== 'gender' && filter !== 'gameName' && (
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
                                        top: '35%',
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
                        <Button variant="contained" sx={{marginTop: 3}} onClick={() => handleApplyFilter()}>Apply
                            filter</Button>
                        <Button variant="contained" sx={{marginTop: 3, marginLeft: 2}}
                                onClick={() => handleHideFilterChange()}>Hide Filter</Button>
                    </Box>
                )}

                <Typography
                    variant="h4" // Makes the header larger
                    sx={{
                        marginTop: 8, // Adds spacing from the top of the container
                    }}
                >
                    Statistics
                </Typography>
                <StatisticsTable data={mockData}/>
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

            <Typography>Filter Statistics</Typography>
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
                <Box sx={{marginTop: 2, textAlign: 'center'}}>
                    <Typography
                        variant="h6">{`Filtering by ${filter.charAt(0).toUpperCase() + filter.slice(1)}`}</Typography>
                    {filter === 'age' && (
                        <Box>
                            <Slider
                                value={age}
                                onChange={handleAgeChange}
                                valueLabelDisplay="auto"
                                min={0}
                                max={100}
                                sx={{marginTop: 2, backgroundColor: 'white', borderColor: 'white'}}
                            />
                            <TextField
                                type="number"
                                value={age}
                                onChange={(e) => setAge(Number(e.target.value))}
                                variant="outlined"
                                sx={{
                                    width: 100,
                                    marginTop: 2,
                                    backgroundColor: 'white',
                                    borderColor: 'white'
                                }}
                            />
                        </Box>
                    )}
                    {filter === 'gender' && (
                        <FormControl variant="outlined"
                                     sx={{width: 150, marginTop: 2, display: "block", marginLeft: '15%'}}>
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
                                    top: '35%',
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
                    <Button variant="contained" sx={{marginTop: 3}} onClick={() => handleApplyFilter()}>Apply
                        filter</Button>
                    <Button variant="contained" sx={{marginTop: 3, marginLeft: 2}}
                            onClick={() => handleHideFilterChange()}>Hide Filter</Button>
                </Box>
            )}

            <StatisticsTable data={statisticsToShow}/>
        </Box>
    )
};

export default StatisticsPage;
