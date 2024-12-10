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
import {Game} from "../model/Game.ts";
import {useGame} from "../hooks/useGames";
import "./GameCard.scss";
import {getGameImage} from "../utils/gameImageMapping.ts";

interface GameCardProps {
    game: Game;
}

export const GameCard = ({game}: GameCardProps) => {
    const [openInfoDialog, setOpenInfoDialog] = useState(false);
    const [openCartDialog, setOpenCartDialog] = useState(false);

    const navigate = useNavigate();
    const {data: gameDetails, isLoading} = useGame(game.name);

    const handleCardClick = () => {
        navigate(`/store/${game.name}`);
    };

    const handleAddToCartClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setOpenCartDialog(true);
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

    const gameImage = getGameImage(game.name);

    return (
        <>
            {/* Card */}
            <Card className="game-card" onClick={handleCardClick}
                  style={{cursor: "pointer"}}>
                <CardMedia
                    component="img"
                    className="game-card-media"
                    alt={game.name}
                    image={gameImage}
                />
                <CardContent className="game-card-content">
                    <Typography gutterBottom variant="h5" component="div">
                        {game.name}
                    </Typography>
                    <Typography variant="h6" color="text.secondary">
                        {game.price}
                    </Typography>
                </CardContent>
                <CardActions className="game-card-actions">
                    <Button
                        size="medium"
                        variant="contained"
                        color="primary"
                        onClick={handleAddToCartClick}
                    >
                        Add to Cart
                    </Button>
                    <Button
                        size="medium"
                        variant="outlined"
                        color="secondary"
                        onClick={handleInfoClick}
                    >
                        Info
                    </Button>
                </CardActions>
            </Card>

            {/* Add to Cart Pop-Up */}
            <Dialog open={openCartDialog} onClose={handleCloseCart} maxWidth="sm" fullWidth>
                <DialogTitle>Added to your cart!</DialogTitle>
                <DialogContent>
                    <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
                        <img
                            src={gameImage}
                            alt={game.name}
                            style={{
                                width: "80px",
                                height: "80px",
                                borderRadius: "8px",
                            }}
                        />
                        <div>
                            <Typography variant="h6">{game.name}</Typography>
                            <Typography variant="body2">{game.price}</Typography>
                        </div>
                    </div>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseCart} color="secondary">
                        Continue Shopping
                    </Button>
                    <Button
                        onClick={() => alert("Navigating to cart")}
                        variant="contained"
                        color="primary"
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