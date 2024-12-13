// import {
//     Chart as ChartJS,
//     BarElement,
//     CategoryScale,
//     LinearScale,
//     Tooltip,
//     Legend,
// } from "chart.js";
// import { Bar } from "react-chartjs-2";
// import { Box, Typography, Paper } from "@mui/material";
// import {useQuery} from "@tanstack/react-query";
// import {getMostPlayedGames} from "../../services/getMostPlayedGames.ts";
// import {getTopPlayersPerGame} from "../../services/getTopPlayersPerGame.ts";
//
// ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);
//
// export const Analytics = () => {
//     const games = [
//         { name: "Game A", plays: 150, topPlayers: ["Player 1", "Player 2", "Player 3"] },
//         { name: "Game B", plays: 120, topPlayers: ["Player 4", "Player 5", "Player 6"] },
//         { name: "Game C", plays: 90, topPlayers: ["Player 7", "Player 8", "Player 9"] },
//         { name: "Game D", plays: 50, topPlayers: ["Player 10", "Player 11", "Player 12"] },
//         { name: "Game E", plays: 40, topPlayers: ["Player 13", "Player 14", "Player 15"] },
//     ];
//
//     const chartData = {
//         labels: games.map((game) => game.name),
//         datasets: [
//             {
//                 label: "Plays",
//                 data: games.map((game) => game.plays),
//                 backgroundColor: "rgba(75, 192, 192, 0.6)",
//                 borderColor: "rgba(75, 192, 192, 1)",
//                 borderWidth: 1,
//             },
//         ],
//     };
//
//     const chartOptions = {
//         responsive: true,
//         maintainAspectRatio: false,
//         scales: {
//             x: {
//                 ticks: {
//                     font: {
//                         size: 16,
//                     },
//                     color: "#333",
//                 },
//             },
//             y: {
//                 beginAtZero: true,
//                 ticks: {
//                     font: {
//                         size: 16,
//                     },
//                     color: "#333",
//                 },
//             },
//         },
//         plugins: {
//             legend: {
//                 labels: {
//                     font: {
//                         size: 14,
//                     },
//                 },
//             },
//             tooltip: {
//                 bodyFont: {
//                     size: 14,
//                 },
//                 titleFont: {
//                     size: 16,
//                 },
//             },
//         },
//     };
//
//
//     const { data: mostPlayedGames } = useQuery({
//         queryKey: ['most-played-games'],
//         queryFn: getMostPlayedGames,
//     });
//
//     const { data: topPlayersPerGame } = useQuery({
//         queryKey: ['top-players-per-game'],
//         queryFn: getTopPlayersPerGame,
//     });
//
//
//     return (
//         <Box
//             sx={{
//                 width: "100vw",
//                 minHeight: "100vh",
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 bgcolor: "rgba(75, 192, 192, 0.2)",
//                 padding: 1,
//                 overflowY: "auto",
//                 paddingTop: { xs: "100px", sm: "120px", md: "140px" },
//             }}
//         >
//
//             <Box
//                 sx={{
//                     display: "flex",
//                     justifyContent: { xs: "center", sm: "space-around" },
//                     alignItems: "center",
//                     width: "100%",
//                     position: "relative",
//                     height: "50px", // Control header space height
//                     marginBottom: 1, // Adds spacing below the header
//                 }}
//             >
//                 <Typography
//                     variant="h3"
//                     sx={{
//                         fontSize: "2.5rem",
//                         fontWeight: "bold",
//                         textAlign: "center",
//                     }}
//                 >
//                     Analytics
//                 </Typography>
//             </Box>
//
//
//             <Box
//                 sx={{
//                     display: "flex",
//                     justifyContent: { xs: "center", sm: "space-around" },
//                     gap: 1,
//                     flexDirection: { xs: "column", sm: "row" },
//                     width: "100%",
//                     height: "70vh",
//                     marginTop: 3,
//                 }}
//             >
//                 <Paper
//                     elevation={3}
//                     sx={{
//                         width: { xs: "100%", sm: "48%" },
//                         height: "100%",
//                         display: "flex",
//                         flexDirection: "column",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         borderRadius: 2,
//                         padding: 2,
//                     }}
//                 >
//                     <Typography variant="h3" gutterBottom>
//                         Most Played Games
//                     </Typography>
//                     <Box
//                         sx={{
//                             width: "100%",
//                             height: "100%",
//                         }}
//                     >
//                         <Bar data={chartData} options={chartOptions} />
//                     </Box>
//                 </Paper>
//
//                 <Paper
//                     elevation={3}
//                     sx={{
//                         width: { xs: "100%", sm: "35%" },
//                         height: "100%",
//                         display: "flex",
//                         flexDirection: "column",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         borderRadius: 2,
//                         padding: 2,
//                     }}
//                 >
//                     <Typography variant="h3" gutterBottom>
//                         Top Players Per Game
//                     </Typography>
//                     <Box
//                         sx={{
//                             width: "100%",
//                             maxHeight: "100%",
//                             overflowY: "auto",
//                             flex: 1,
//                             display: "flex",
//                             flexDirection: "column",
//                             alignItems: "center",
//                         }}
//                     >
//                         {games.map((game, index) => (
//                             <Box
//                                 key={index}
//                                 sx={{
//                                     marginBottom: 2,
//                                     padding: 1,
//                                     borderBottom: "1px solid #ddd",
//                                     textAlign: "center",
//                                 }}
//                             >
//                                 <Typography variant="h5" sx={{ fontSize: "2rem", fontWeight: "bold" }}>
//                                     {game.name}
//                                 </Typography>
//
//                                 <ol style={{ paddingLeft: "0", listStylePosition: "inside", fontSize: "1.2rem" }}>
//                                     {game.topPlayers.map((player, playerIndex) => (
//                                         <li key={playerIndex} style={{ fontSize: "1.2rem" }}>
//                                             {player}
//                                         </li>
//                                     ))}
//                                 </ol>
//                             </Box>
//                         ))}
//                     </Box>
//                 </Paper>
//             </Box>
//
//         </Box>
//     );
// };







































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
// import { useQuery } from "@tanstack/react-query";
// import { getMostPlayedGames } from "../../services/getMostPlayedGames.ts";
// import { getTopPlayersPerGame } from "../../services/getTopPlayersPerGame.ts";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export const Analytics = () => {
    const games = [
        { name: "Game A", plays: 150, topPlayers: ["Player 1", "Player 2", "Player 3"] },
        { name: "Game B", plays: 120, topPlayers: ["Player 4", "Player 5", "Player 6"] },
        { name: "Game C", plays: 90, topPlayers: ["Player 7", "Player 8", "Player 9"] },
        { name: "Game D", plays: 50, topPlayers: ["Player 10", "Player 11", "Player 12"] },
        { name: "Game E", plays: 40, topPlayers: ["Player 13", "Player 14", "Player 15"] },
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
            x: {
                ticks: {
                    font: {
                        size: 16,
                    },
                    color: "#333",
                },
            },
            y: {
                beginAtZero: true,
                ticks: {
                    font: {
                        size: 16,
                    },
                    color: "#333",
                },
            },
        },
        plugins: {
            legend: {
                labels: {
                    font: {
                        size: 14,
                    },
                },
            },
            tooltip: {
                bodyFont: {
                    size: 14,
                },
                titleFont: {
                    size: 16,
                },
            },
        },
    };

    // const { data: mostPlayedGames } = useQuery({
    //     queryKey: ['most-played-games'],
    //     queryFn: getMostPlayedGames,
    // });
    //
    // const { data: topPlayersPerGame } = useQuery({
    //     queryKey: ['top-players-per-game'],
    //     queryFn: getTopPlayersPerGame,
    // });

    return (
        <Box
            sx={{
                width: "100vw",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                bgcolor: "rgba(75, 192, 192, 0.2)",
                padding: 1,
                overflowY: "auto",
                paddingTop: { xs: "100px", sm: "120px", md: "140px" },
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100%",
                    marginBottom: 2,
                    position: "relative",
                }}
            >
                <Typography
                    variant="h3"
                    sx={{
                        fontSize: "2.5rem",
                        fontWeight: "bold",
                        textAlign: "center",
                        position: "relative",
                    }}
                >
                    Analytics
                </Typography>
            </Box>

            {/* Charts Container */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    width: "100%",
                    justifyContent: "space-between",
                    marginTop: 3,
                    paddingX: { xs: 2, sm: 5 },
                    gap: 2,
                }}
            >
                {/* Left Chart */}
                <Paper
                    elevation={3}
                    sx={{
                        width: {
                            xs: "100%", // Full width in column mode
                            sm: "calc(50% - 40px)", // Half width in row mode, adjusted for alignment
                        },
                        height: "70vh",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 2,
                        padding: 2,
                    }}
                >
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{
                            fontSize: { xs: "1.5rem", sm: "2rem" }, // Make title responsive
                            fontWeight: "bold",
                            textAlign: "center",
                            overflowWrap: "break-word", // Prevent overflow
                        }}
                    >
                        Top 5 Played Games
                    </Typography>

                    <Box sx={{ width: "100%", height: "100%" }}>
                        <Bar data={chartData} options={chartOptions} />
                    </Box>
                </Paper>

                {/* Right Chart */}
                <Paper
                    elevation={3}
                    sx={{
                        width: {
                            xs: "100%", // Full width in column mode
                            sm: "calc(50% - 40px)", // Half width in row mode, adjusted for alignment
                        },
                        height: "70vh",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 2,
                        padding: 2,
                    }}
                >
                    <Typography variant="h3" gutterBottom
                                sx={{
                                    fontSize: { xs: "2rem", sm: "2rem" }, // Make title responsive
                                    fontWeight: "bold",
                                    textAlign: "center",
                                    overflowWrap: "break-word", // Prevent overflow
                                }}
                    >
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
                                <Typography variant="h5" sx={{ fontSize: "2rem", fontWeight: "bold" }}>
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
