import React, {useState} from "react";
import {
    Button,
    Card,
    CardActions,
    CardContent,
    CardMedia,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography,
} from "@mui/material";
import {useNavigate} from "react-router-dom";
import Game from "../model/Game.ts";
import {useGame} from "../hooks/useGames";
import {getGameImage} from "../utils/gameImageMapping.ts";
import {useCart} from "../hooks/useCart.ts";

interface GameCardProps {
    game: Game;
    setCartVisible: React.Dispatch<React.SetStateAction<boolean>>; // Prop for toggling cart visibility
}

export const GameCard = ({game, setCartVisible}: GameCardProps) => {
    const [openInfoDialog, setOpenInfoDialog] = useState(false);
    const [openCartDialog, setOpenCartDialog] = useState(false);
    const {data: gameDetails, isLoading} = useGame(game.name);

    const {cart, addToCart} = useCart(); // Use the cart context
    const navigate = useNavigate();
    const gameImage = getGameImage(game.name);
    const isInCart = cart.some((item) => item.id === game.id); // Check if the game is already in the cart


    const handleCardClick = () => {
        navigate(`/store/${game.name}`);
    };

    const handleAddToCartClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!cart.find((item) => item.id === game.id)) {
            addToCart(game);
            setOpenCartDialog(true);
        }
    };

    const handleViewCart = () => {
        setOpenCartDialog(false); // Close the pop-up
        setCartVisible(true); // Show the cart
    };

    const handleInfoClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setOpenInfoDialog(true);
    };

    const handleCloseCart = () => {
        setOpenCartDialog(false);
    };

    const handleCloseInfo = () => {
        setOpenInfoDialog(false);
    };

    return (
        <>
            {/* Card */}
            <Card
                onClick={handleCardClick}
                sx={{
                    flex: "0 0 300px",
                    maxWidth: "300px",
                    minWidth: "300px",
                    margin: "20px",
                    padding: "20px",
                    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                    borderRadius: "20px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    backgroundColor: "#fff",
                }}
            >
                <CardMedia
                    component="img"
                    alt={game.name}
                    image={gameImage}
                    sx={{
                        width: "100%",
                        height: "200px",
                        objectFit: "cover",
                        borderRadius: "8px",
                    }}
                />
                <CardContent sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "10px 0",
                }}>
                    <Typography gutterBottom variant="h5" component="div">
                        {game.name}
                    </Typography>
                    <Typography variant="h6" color="text.secondary">
                        {game.price}
                    </Typography>
                </CardContent>
                <CardActions sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                }}>
                    <Button
                        size="medium"
                        variant="contained"
                        color="primary"
                        onClick={handleAddToCartClick}
                        disabled={isInCart} // Disable button if already in cart
                        sx={{
                            width: "80%",
                            maxWidth: "250px",
                            height: "45px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        {isInCart ? "In Cart" : "Add to Cart"}
                    </Button>
                    <Button
                        size="medium"
                        variant="outlined"
                        color="secondary"
                        onClick={handleInfoClick}
                        sx={{
                            width: "80%",
                            maxWidth: "250px",
                            height: "45px",
                        }}
                    >
                        Info
                    </Button>
                </CardActions>
            </Card>

            {/* Add to Cart Pop-Up */}
            <Dialog
                open={openCartDialog}
                onClose={handleCloseCart}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    style: {
                        marginRight: "20px",
                        borderRadius: "15px",
                        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)",
                    },
                }}
            >
                <DialogTitle
                    style={{textAlign: "center", fontWeight: "bold", color: "#4CAF50"}}
                >
                    🎉 Added to your cart!
                </DialogTitle>
                <DialogContent>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "15px",
                            padding: "20px",
                            border: "1px solid #ddd",
                            borderRadius: "10px",
                            backgroundColor: "#f9f9f9",
                        }}
                    >
                        <img
                            src={gameImage}
                            alt={game.name}
                            style={{
                                width: "100px",
                                height: "100px",
                                borderRadius: "8px",
                                objectFit: "cover",
                            }}
                        />
                        <div>
                            <Typography
                                variant="h6"
                                style={{fontWeight: "bold", color: "#333"}}
                            >
                                {game.name}
                            </Typography>
                            <Typography
                                variant="body2"
                                style={{fontSize: "16px", color: "#555"}}
                            >
                                {game.price}
                            </Typography>
                        </div>
                    </div>
                </DialogContent>
                <DialogActions style={{justifyContent: "space-between", padding: "20px"}}>
                    <Button
                        onClick={handleCloseCart}
                        variant="outlined"
                        color="secondary"
                        style={{
                            fontWeight: "bold",
                            textTransform: "none",
                            borderColor: "#9C27B0",
                            color: "#9C27B0",
                            padding: "10px 20px",
                            width: "45%",
                            fontSize: "16px",
                        }}
                    >
                        Continue Shopping
                    </Button>
                    <Button
                        onClick={handleViewCart} // Navigate to the cart
                        variant="contained"
                        color="primary"
                        style={{
                            fontWeight: "bold",
                            textTransform: "none",
                            padding: "10px 20px",
                            width: "45%",
                            fontSize: "16px",
                        }}
                    >
                        View My Cart
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Info Pop-Up Dialog */}
            <Dialog open={openInfoDialog} onClose={handleCloseInfo} maxWidth="sm" fullWidth>
                <DialogTitle>
                    <Typography
                        variant="h4"
                        style={{fontWeight: "bold", textAlign: "center"}}
                    >
                        {game.name} Details
                    </Typography>
                </DialogTitle>
                <DialogContent>
                    {isLoading ? (
                        <Typography style={{textAlign: "center", marginTop: "20px"}}>
                            Loading details...
                        </Typography>
                    ) : gameDetails ? (
                        <div style={{padding: "20px", textAlign: "left"}}>
                            {[
                                ["Description", gameDetails.description],
                                ["Release Date", gameDetails.releaseDate],
                                ["Genre", gameDetails.genre],
                                ["Age Limit", `${gameDetails.ageLimit}+`],
                                ["Rating", `${gameDetails.rating}/5`],
                            ].map(([label, value]) => (
                                <div key={label} style={{marginBottom: "15px"}}>
                                    <Typography
                                        variant="h6"
                                        style={{color: "#007BFF", marginBottom: "5px"}}
                                    >
                                        <strong>{label}:</strong>
                                    </Typography>
                                    <Typography variant="body1" style={{lineHeight: 1.6}}>
                                        {value}
                                    </Typography>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <Typography
                            color="error"
                            style={{textAlign: "center", marginTop: "20px"}}
                        >
                            Failed to load game details
                        </Typography>
                    )}
                </DialogContent>
                <DialogActions style={{justifyContent: "center", padding: "20px"}}>
                    <Button
                        onClick={handleCloseInfo}
                        variant="contained"
                        color="primary"
                        style={{
                            padding: "10px 20px",
                            fontSize: "16px",
                            fontWeight: "bold",
                        }}
                    >
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};
