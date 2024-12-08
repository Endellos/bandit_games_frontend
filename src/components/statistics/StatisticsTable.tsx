import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import { PlayerGameStatistic } from "../../model/PlayerGameStatistic.ts";

interface StatisticsTableProps {
    data: PlayerGameStatistic[] | undefined;
}

const StatisticsTable: React.FC<StatisticsTableProps> = ({ data }) => {

    return (
        <TableContainer component={Paper} sx={{ width: "80%", marginTop: "5%" }}>
            <Table sx={{ minWidth: 650 }} aria-label="analytics data table">
                <TableHead>
                    <TableRow>
                        <TableCell>Player Name</TableCell>
                        <TableCell>Game Name</TableCell>
                        <TableCell>Total Games Played</TableCell>
                        <TableCell>Wins</TableCell>
                        <TableCell>Loses</TableCell>
                        <TableCell>Win/Lose Ratio</TableCell>
                        <TableCell>Total Time Played</TableCell>
                        <TableCell>Highest Score</TableCell>
                        <TableCell>Total Number of Moves</TableCell>
                        <TableCell>Age</TableCell>
                        <TableCell>Country</TableCell>
                        <TableCell>Gender</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data?.map((row, index) => (
                        <TableRow key={index}>
                            <TableCell>{row.playerName}</TableCell>
                            <TableCell>{row.gameName}</TableCell>
                            <TableCell>{row.totalGamesPlayed}</TableCell>
                            <TableCell>{row.wins}</TableCell>
                            <TableCell>{row.loses}</TableCell>
                            <TableCell>{row.winLoseRatio.toFixed(2)}</TableCell>
                            <TableCell>{row.totalTimePlayed}</TableCell>
                            <TableCell>{row.highestScore || "N/A"}</TableCell>
                            <TableCell>{row.totalNumberOfMoves}</TableCell>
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
