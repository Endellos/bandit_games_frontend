import {Box, Button, CircularProgress, Typography} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import StatisticsTable from "./StatisticsTable.tsx";
import { downloadCSV } from "../../utils/csvUtils.ts";
import { getAllStatistics } from "../../services/getAllStatistics.ts";
import {Gender} from "../../model/Gender.ts";

const Statistics = () => {

    const { isError, isLoading, data} = useQuery({
        queryKey: ['statistics'],
        queryFn: getAllStatistics,
    });

    const handleDownload = () => {
        if (data) {
            downloadCSV(data, 'analytics-data.csv');
        }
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
        // return (
        //     <Box
        //         sx={{
        //             display: 'flex',
        //             flexDirection: 'column',
        //             alignItems: 'center',
        //             justifyContent: 'center',
        //             height: '100vh',
        //             padding: 2,
        //             width: '100vw'
        //         }}
        //     >
        //         <Typography variant="h6" color="error" sx={{ fontSize: '1.5rem' }}>
        //             Error loading statistics
        //         </Typography>
        //     </Box>
        // );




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
                    <Button variant="contained">Game Name</Button>
                    <Button variant="contained">Player Name</Button>
                    <Button variant="contained">Age</Button>
                    <Button variant="contained">Gender</Button>
                    <Button variant="contained">Country</Button>

                    <Button variant="contained" onClick={handleDownload}>
                        Download CSV
                    </Button>
                </Box>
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
            {/* Buttons Section */}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 2,
                    flexWrap: 'wrap',
                    marginTop: '10%'
                }}
            >
                <Button variant="contained">Game Name</Button>
                <Button variant="contained">Player Name</Button>
                <Button variant="contained">Age</Button>
                <Button variant="contained">Gender</Button>
                <Button variant="contained">Country</Button>

                <Button variant="contained" onClick={handleDownload}>
                    Download CSV
                </Button>
            </Box>

            {data && <StatisticsTable data={data} />}
        </Box>
    );
};

export default Statistics;
