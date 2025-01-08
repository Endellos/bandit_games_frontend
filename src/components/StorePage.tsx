import {Box, CircularProgress, Drawer, Fab, Typography} from "@mui/material";
import {GameCard} from "./GameCard.tsx";
import {useGames, useMyGames} from "../hooks/useGames";
import {useState} from "react";
import {Cart} from "./Cart.tsx";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const StorePage = () => {
    const {data: games, isLoading, isError, error} = useGames();
    const {data: purchasedGames, isLoading: isLoadingPurchasedGames} = useMyGames(); // Fetch purchased games
    const [isCartOpen, setCartOpen] = useState(false); // State for controlling drawer visibility

    if (isLoading || isLoadingPurchasedGames) {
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

    // Filter out purchased games
    const filteredGames = games?.filter(
        (game) => !purchasedGames?.some((purchasedGame) => purchasedGame.id === game.id)
    );

    return (
        <Box style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh", // Ensures full height
            minWidth: "100vw", // Ensures full width
            padding: "100px 20px",
            boxSizing: "border-box",
            backgroundColor: "#121212",
        }}>
            {/* View Cart Button */}
            <Fab
                variant="extended"
                onClick={() => setCartOpen(true)} // Open the drawer
                color="primary"
                style={{
                    position: "fixed",
                    top: "100px",
                    right: "20px",
                    zIndex: 1000,
                }}
            >
                <ShoppingCartIcon style={{marginRight: "8px"}}/>
                Cart
            </Fab>

            {/* Drawer for the Cart */}
            <Drawer
                anchor="right"
                open={isCartOpen}
                onClose={() => setCartOpen(false)} // Close the drawer
                PaperProps={{
                    style: {
                        width: "300px", // Set the drawer width
                        padding: "20px",
                        backgroundColor: "#f9f9f9",
                    },
                }}
            >
                <Cart/>
            </Drawer>

            {/* StorePage Grid */}
            <Box style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center", // Centers items vertically in the container
                gap: "24px",
                maxWidth: "1200px",
                width: "100%",
            }}>
                {filteredGames && filteredGames.length > 0 ? (
                    filteredGames.map((game) => (
                        <GameCard game={game} key={game.id} setCartVisible={setCartOpen}/>
                    ))
                ) : (
                    <Typography
                        variant="h6"
                        sx={{
                            textAlign: "center",
                            marginTop: "50px",
                            color:"white",
                        }}
                    >
                        There are no games for you to buy right now.
                    </Typography>
                )}
            </Box>
        </Box>
    );
};

export default StorePage;
