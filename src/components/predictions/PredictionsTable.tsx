import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import {GamePlayerPrediction} from "../../model/GamePlayerPrediction.ts";

interface PredictionsTableProps {
    data: GamePlayerPrediction[] | undefined;
}

const PredictionsTable: React.FC<PredictionsTableProps> = ({ data }) => {

    return (
        <TableContainer component={Paper} sx={{ width: "50%", marginTop: 2 }}>
            <Table sx={{ minWidth: 650 }} aria-label="analytics data table">
                <TableHead>
                    <TableRow>
                        <TableCell sx={{textAlign:"center"}}>Player Name</TableCell>
                        <TableCell sx={{textAlign:"center"}}>Game Name</TableCell>
                        <TableCell sx={{textAlign:"center"}}>Churn(%)</TableCell>
                        <TableCell sx={{textAlign:"center"}}>Game engagement(%)</TableCell>
                        <TableCell sx={{textAlign:"center"}}>Win probability(%)</TableCell>
                        <TableCell sx={{textAlign:"center"}}>Expertise classification</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data?.map((row, index) => (
                        <TableRow key={index}>
                            <TableCell sx={{textAlign:"center"}}>{row.playerName}</TableCell>
                            <TableCell sx={{textAlign:"center"}}>{row.gameName}</TableCell>
                            <TableCell sx={{textAlign:"center"}}>{row.churn}</TableCell>
                            <TableCell sx={{textAlign:"center"}}>{row.gameEngagement}</TableCell>
                            <TableCell sx={{textAlign:"center"}}>{row.winProbability}</TableCell>
                            <TableCell sx={{textAlign:"center"}}>{row.expertiseClassification}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default PredictionsTable;
