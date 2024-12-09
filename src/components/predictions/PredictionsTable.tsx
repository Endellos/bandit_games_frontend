import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import {GamePlayerPrediction} from "../../model/GamePlayerPrediction.ts";

interface PredictionsTableProps {
    data: GamePlayerPrediction[] | undefined;
}

const PredictionsTable: React.FC<PredictionsTableProps> = ({ data }) => {

    return (
        <TableContainer component={Paper} sx={{ width: "80%", marginTop: "5%" }}>
            <Table sx={{ minWidth: 650 }} aria-label="analytics data table">
                <TableHead>
                    <TableRow>
                        <TableCell>Player Name</TableCell>
                        <TableCell>Game Name</TableCell>
                        <TableCell>Churn</TableCell>
                        <TableCell>Game engagement</TableCell>
                        <TableCell>Win probability</TableCell>
                        <TableCell>Expertise classification</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data?.map((row, index) => (
                        <TableRow key={index}>
                            <TableCell>{row.playerName}</TableCell>
                            <TableCell>{row.gameName}</TableCell>
                            <TableCell>{row.churn}</TableCell>
                            <TableCell>{row.gameEngagement}</TableCell>
                            <TableCell>{row.winProbability}</TableCell>
                            <TableCell>{row.expertiseClassification}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default PredictionsTable;
