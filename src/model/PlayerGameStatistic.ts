import {Gender} from "./Gender.ts";

export interface PlayerGameStatistic {

    playerName: string;
    gameName: string;
    totalGamesPlayed: number;
    wins: number;
    loses: number;
    winLoseRatio: number;
    totalTimePlayed: string;
    highestScore: number | null;
    totalNumberOfMoves: number;
    age: number;
    country: string;
    gender: Gender;
}