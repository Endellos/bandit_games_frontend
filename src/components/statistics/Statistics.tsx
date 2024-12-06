import {Box, Button} from '@mui/material';
import StatisticsTable from "./StatisticsTable.tsx";
import {downloadCSV} from "../../utils/csvUtils.ts";

const Statistics = () => {
    const data = [
        {
            playerId: 'player1',
            gameId: 'game123',
            totalGamesPlayed: 100,
            wins: 60,
            loses: 40,
            winLoseRatio: 1.5,
            totalTimePlayed: {hours: 2, minutes: 30},
            highestScore: 2000,
            numberOfMoves: 5000,
            duration: {minutes: 45, seconds: 30},
            age: 25,
            gender: 'Male',
            country: 'USA'
        },
        {
            playerId: 'player2',
            gameId: 'game456',
            totalGamesPlayed: 80,
            wins: 40,
            loses: 40,
            winLoseRatio: 1,
            totalTimePlayed: {hours: 1, minutes: 20},
            highestScore: 1500,
            numberOfMoves: 4000,
            duration: {minutes: 30, seconds: 15},
            age: 28,
            gender: 'Female',
            country: 'Venezuela'
        },
        // Add more rows as necessary
    ];

    const handleDownload = () => {
        // Convert data into CSV format and download as 'analytics-data.csv'
        downloadCSV(data, 'analytics-data.csv');
    };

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
                    marginTop: '10%', // Use percentage to control vertical spacing from top
                }}
            >
                <Button variant="contained">Start Date</Button>
                <Button variant="contained">End Date</Button>
                <Button variant="contained">Game ID</Button>
                <Button variant="contained">Player ID</Button>
                <Button variant="contained">Age</Button>
                <Button variant="contained">Gender</Button>
                <Button variant="contained">Location</Button>

                <Button variant="contained" onClick={handleDownload}>
                    Download CSV
                </Button>
            </Box>

            {/* Game Table Section */}
            <StatisticsTable data={data}/>
        </Box>
    );
};

export default Statistics;