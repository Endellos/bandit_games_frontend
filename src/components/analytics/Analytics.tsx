//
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
//
// // Register Chart.js components
// ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);
//
// export const Analytics = () => {
//     const games = [
//         { name: "Game A", plays: 150, topPlayers: ["Player 1", "Player 2", "Player 3"] },
//         { name: "Game B", plays: 120, topPlayers: ["Player 4", "Player 5", "Player 6"] },
//         { name: "Game C", plays: 90, topPlayers: ["Player 7", "Player 8", "Player 9"] },
//         { name: "Game D", plays: 50, topPlayers: ["Player 10", "Player 11", "Player 12"] },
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
//             y: { beginAtZero: true },
//         },
//     };
//
//     return (
//         <Box
//             sx={{
//                 width: "100vw",
//                 minHeight: "100vh",
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 justifyContent: "flex-start",
//                 bgcolor: "rgba(75, 192, 192, 0.2)",
//                 padding: 2,
//                 overflowY: "auto", // Enables scrolling on the entire page
//                 paddingTop: { xs: "100px", sm: "120px", md: "140px" }, // Responsive top padding
//                 margin: 0, // Remove any margin causing the extra space
//             }}
//         >
//             {/* Container for both charts */}
//             <Box
//                 sx={{
//                     display: "flex",
//                     justifyContent: "space-between", // Distribute space between the two charts
//                     flexDirection: { xs: "column", sm: "row" }, // Stack vertically on small screens, horizontally on larger ones
//                     width: "100%",
//                     gap: 3, // Space between the two sections
//                     height: "70vh", // Full height for the container (70% of the viewport height)
//                     marginBottom: 0, // Remove margin below the charts
//                 }}
//             >
//                 {/* Most Played Games Section */}
//                 <Paper
//                     elevation={3}
//                     sx={{
//                         width: { xs: "100%", sm: "48%" }, // 100% width on small screens, 48% on larger
//                         height: "100%", // 100% height of the container
//                         display: "flex",
//                         flexDirection: "column",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         borderRadius: 2,
//                         padding: 2,
//                     }}
//                 >
//                     <Typography variant="h4" gutterBottom>
//                         Most Played Games
//                     </Typography>
//                     <Box
//                         sx={{
//                             width: "100%",
//                             height: "80%", // Use 80% of the paper height for the chart
//                         }}
//                     >
//                         <Bar data={chartData} options={chartOptions} />
//                     </Box>
//                 </Paper>
//
//                 {/* Top Players Section */}
//                 <Paper
//                     elevation={3}
//                     sx={{
//                         width: { xs: "100%", sm: "48%" }, // 100% width on small screens, 48% on larger
//                         height: "100%", // 100% height of the container
//                         display: "flex",
//                         flexDirection: "column",
//                         alignItems: "center",
//                         justifyContent: "flex-start",
//                         borderRadius: 2,
//                         padding: 2,
//                     }}
//                 >
//                     <Typography variant="h4" gutterBottom>
//                         Top Players Per Game
//                     </Typography>
//                     <Box
//                         sx={{
//                             width: "100%",
//                             maxHeight: "100%", // Take the full height of the container
//                             overflowY: "auto", // Enables scrolling inside this box if content overflows
//                             flex: 1,
//                         }}
//                     >
//                         {games.map((game, index) => (
//                             <Box
//                                 key={index}
//                                 sx={{
//                                     marginBottom: 2,
//                                     padding: 1,
//                                     borderBottom: "1px solid #ddd",
//                                 }}
//                             >
//                                 <Typography variant="h6">{game.name}</Typography>
//                                 <ol>
//                                     {game.topPlayers.map((player, playerIndex) => (
//                                         <li key={playerIndex}>{player}</li>
//                                     ))}
//                                 </ol>
//                             </Box>
//                         ))}
//                     </Box>
//                 </Paper>
//             </Box>
//
//             {/* Footer */}
//             <Box
//                 sx={{
//                     width: "100%",
//                     bgcolor: "#fff",
//                     padding: 2,
//                     marginTop: 3,
//                     textAlign: "center",
//                 }}
//             >
//             </Box>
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

// Register Chart.js components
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
                overflowY: "auto", // Enables scrolling on the entire page
                paddingTop: { xs: "100px", sm: "120px", md: "140px" }, // Responsive top padding
                margin: 0, // Remove any margin causing the extra space
            }}
        >
            {/* Container for both charts */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between", // Distribute space between the two charts
                    flexDirection: { xs: "column", sm: "row" }, // Stack vertically on small screens, horizontally on larger ones
                    width: "100%",
                    gap: 3, // Space between the two sections
                    height: "70vh", // Full height for the container (70% of the viewport height)
                    marginBottom: 0, // Remove margin below the charts
                }}
            >
                {/* Most Played Games Section */}
                <Paper
                    elevation={3}
                    sx={{
                        width: { xs: "100%", sm: "48%" }, // 100% width on small screens, 48% on larger
                        height: "100%", // 100% height of the container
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
                            height: "80%", // Use 80% of the paper height for the chart
                        }}
                    >
                        <Bar data={chartData} options={chartOptions} />
                    </Box>
                </Paper>

                {/* Top Players Section */}
                <Paper
                    elevation={3}
                    sx={{
                        width: { xs: "100%", sm: "48%" }, // 100% width on small screens, 48% on larger
                        height: "100%", // 100% height of the container
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center", // Center vertically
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
                            maxHeight: "100%", // Take the full height of the container
                            overflowY: "auto", // Enables scrolling inside this box if content overflows
                            flex: 1,
                            display: "flex",
                            flexDirection: "column", // Stack the player list vertically
                            alignItems: "center", // Center horizontally
                        }}
                    >
                        {games.map((game, index) => (
                            <Box
                                key={index}
                                sx={{
                                    marginBottom: 2,
                                    padding: 1,
                                    borderBottom: "1px solid #ddd",
                                    textAlign: "center", // Center the text
                                }}
                            >
                                {/* Game name - Larger text size */}
                                <Typography variant="h5" sx={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                                    {game.name}
                                </Typography>

                                {/* Player list with larger text */}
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
