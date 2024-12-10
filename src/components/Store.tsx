import {Box, CircularProgress, Typography} from "@mui/material";
import {GameCard} from "./GameCard.tsx";
import {useGames} from "../hooks/useGames";
import "./Store.scss";

const Store = () => {
    const {data: games, isLoading, isError, error} = useGames();

    if (isLoading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                    backgroundColor: "#1f1f1f",
                }}
            >
                <CircularProgress size={50}/>
            </Box>
        );
    }

    if (isError) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                    backgroundColor: "#1f1f1f",
                }}
            >
                <Typography variant="h6" color="error">
                    {error instanceof Error ? error.message : "An unknown error occurred"}
                </Typography>
            </Box>
        );
    }

    return (
        <div className="store-container">
            <div className="store-grid">
                {games?.map((game) => (
                    <GameCard game={game} key={game.id}/>
                ))}
            </div>
        </div>
    );
};

export default Store;
