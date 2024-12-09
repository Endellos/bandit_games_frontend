import {
    Chart as ChartJS,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { Box, Typography, Paper } from "@mui/material";
import {useQuery} from "@tanstack/react-query";
import {getMostPlayedGames} from "../../services/getMostPlayedGames.ts";
import {getTopPlayersPerGame} from "../../services/getTopPlayersPerGame.ts";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export const Analytics = () => {
    const games = [
        { name: "Game A", plays: 150, topPlayers: ["Player 1", "Player 2", "Player 3"] },
        { name: "Game B", plays: 120, topPlayers: ["Player 4", "Player 5", "Player 6"] },
        { name: "Game C", plays: 90, topPlayers: ["Player 7", "Player 8", "Player 9"] },
        { name: "Game D", plays: 50, topPlayers: ["Player 10", "Player 11", "Player 12"] },
    ];

    const chartData = {
        labels: games.map((game) => game.name),
        datasets: [
            {
                label: "Plays",
                data: games.map((game) => game.plays),
                backgroundColor: "rgba(75, 192, 192, 0.6)",
                borderColor: "rgba(75, 192, 192, 1)",
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: { beginAtZero: true },
        },
    };

    const { data: mostPlayedGames } = useQuery({
        queryKey: ['most-played-games'],
        queryFn: getMostPlayedGames,
    });

    const { data: topPlayersPerGame } = useQuery({
        queryKey: ['top-players-per-game'],
        queryFn: getTopPlayersPerGame,
    });



    console.log(mostPlayedGames);
    console.log(topPlayersPerGame);



    return (
        <Box
            sx={{
                width: "100vw",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-start",
                bgcolor: "rgba(75, 192, 192, 0.2)",
                padding: 2,
                overflowY: "auto",
                paddingTop: { xs: "100px", sm: "120px", md: "140px" },
                margin: 0,
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexDirection: { xs: "column", sm: "row" },
                    width: "100%",
                    gap: 3,
                    height: "70vh",
                    marginBottom: 0,
                }}
            >
                <Paper
                    elevation={3}
                    sx={{
                        width: { xs: "100%", sm: "48%" },
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 2,
                        padding: 2,
                    }}
                >
                    <Typography variant="h4" gutterBottom>
                        Most Played Games
                    </Typography>
                    <Box
                        sx={{
                            width: "100%",
                            height: "80%",
                        }}
                    >
                        <Bar data={chartData} options={chartOptions} />
                    </Box>
                </Paper>

                <Paper
                    elevation={3}
                    sx={{
                        width: { xs: "100%", sm: "48%" },
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 2,
                        padding: 2,
                    }}
                >
                    <Typography variant="h4" gutterBottom>
                        Top Players Per Game
                    </Typography>
                    <Box
                        sx={{
                            width: "100%",
                            maxHeight: "100%",
                            overflowY: "auto",
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                        }}
                    >
                        {games.map((game, index) => (
                            <Box
                                key={index}
                                sx={{
                                    marginBottom: 2,
                                    padding: 1,
                                    borderBottom: "1px solid #ddd",
                                    textAlign: "center",
                                }}
                            >
                                <Typography variant="h5" sx={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                                    {game.name}
                                </Typography>

                                <ol style={{ paddingLeft: "0", listStylePosition: "inside", fontSize: "1.2rem" }}>
                                    {game.topPlayers.map((player, playerIndex) => (
                                        <li key={playerIndex} style={{ fontSize: "1.2rem" }}>
                                            {player}
                                        </li>
                                    ))}
                                </ol>
                            </Box>
                        ))}
                    </Box>
                </Paper>
            </Box>

        </Box>
    );
};
