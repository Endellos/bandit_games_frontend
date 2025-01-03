interface PredictionData {
    churnPrediction: {
        result: string;
        probability: string;
        advice: string;
    };
    winProbability: {
        probability: string;
        advice: string;
    };
    engagementPrediction: {
        predictedEngagement: string;
        rawMinutes: number;
        advice: string;
    };
    skillAssessment: {
        predictedLevel: string;
        currentStats: {
            gamesPlayed: number;
            winRate: number;
            totalPlaytime: number;
        };
        advice: string;
    };
}

export default PredictionData;
