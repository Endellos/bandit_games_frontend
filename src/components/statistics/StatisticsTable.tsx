import React from 'react';
import {Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow} from '@mui/material';

type StatisticsData = {
    playerId: string;
    gameId: string;
    totalGamesPlayed: number;
    wins: number;
    loses: number;
    winLoseRatio: number;
    totalTimePlayed: { hours: number, minutes: number };
    highestScore: number;
    numberOfMoves: number;
    duration: { minutes: number, seconds: number };
    age: number;
    country: string;
    gender: string;
};

type GameTableProps = {
    data: StatisticsData[];
};

const StatisticsTable: React.FC<GameTableProps> = ({data}) => {

    const formatTimePlayed = (time: { hours: number, minutes: number }) => {
        return `${time.hours} hours ${time.minutes} minutes`;
    };

    const formatDuration = (duration: { minutes: number, seconds: number }) => {
        return `${duration.minutes} minutes ${duration.seconds} seconds`;
    };

    return (
        <TableContainer component={Paper} sx={{width: '80%', marginTop: '5%'}}>
            <Table sx={{minWidth: 650}} aria-label="analytics data table">
                <TableHead>
                    <TableRow>
                        <TableCell>Player ID</TableCell>
                        <TableCell>Game ID</TableCell>
                        <TableCell>Total Games Played</TableCell>
                        <TableCell>Wins</TableCell>
                        <TableCell>Loses</TableCell>
                        <TableCell>Win/Lose Ratio</TableCell>
                        <TableCell>Total Time Played</TableCell>
                        <TableCell>Highest Score</TableCell>
                        <TableCell>Number of Moves</TableCell>
                        <TableCell>Duration</TableCell>
                        <TableCell>Age</TableCell>
                        <TableCell>Country</TableCell>
                        <TableCell>Gender</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((row, index) => (
                        <TableRow key={index}>
                            <TableCell>{row.playerId}</TableCell>
                            <TableCell>{row.gameId}</TableCell>
                            <TableCell>{row.totalGamesPlayed}</TableCell>
                            <TableCell>{row.wins}</TableCell>
                            <TableCell>{row.loses}</TableCell>
                            <TableCell>{row.winLoseRatio}</TableCell>
                            <TableCell>{formatTimePlayed(row.totalTimePlayed)}</TableCell>
                            <TableCell>{row.highestScore}</TableCell>
                            <TableCell>{row.numberOfMoves}</TableCell>
                            <TableCell>{formatDuration(row.duration)}</TableCell>
                            <TableCell>{row.age}</TableCell>
                            <TableCell>{row.country}</TableCell>
                            <TableCell>{row.gender}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default StatisticsTable;
