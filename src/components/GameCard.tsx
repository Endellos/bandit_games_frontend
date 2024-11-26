import React, {useState} from "react";
import {
    Button,
    Card,
    CardActions,
    CardContent,
    CardMedia,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    List,
    ListItem,
    ListItemText,
    Typography,
} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {Game} from "../model/Game.ts";
import "./GameCard.scss";
import axios from "axios";

interface GameCardProps {
    game: Game;
}

export const GameCard = ({game}: GameCardProps) => {
    const [open, setOpen] = useState(false); // State for the popup dialog
    const [cartOpen, setCartOpen] = useState(false); // State for the Add to Cart popup
    const [details, setDetails] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate(); // React Router navigation hook

    const handleCardClick = () => {
        // Navigate to the game detail page when clicking on the card (excluding the "Info" button)
        navigate(`/store/${game.id}`);
    };

    const handleAddToCartClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent triggering the card click
        setCartOpen(true); // Open Add to Cart popup
    };

    const handleInfoClick = async (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent triggering the card click
        setOpen(true); // Open Info dialog
        setLoading(true); // Show loading indicator
        try {
            const response = await axios.get(`/api/games/${game.id}`);
            setDetails(response.data);
        } catch (error) {
            console.error("Error fetching game details:", error);
            setDetails({error: "Failed to load game details."});
        } finally {
            setLoading(false); // Hide loading indicator
        }
    };

    const handleCloseCart = () => {
        setCartOpen(false);
    };

    const handleCloseInfo = () => {
        setOpen(false);
        setDetails(null);
    };

    return (
        <>
            {/* Card */}
            <Card className="game-card" onClick={handleCardClick} style={{cursor: "pointer"}}>
                <CardMedia
                    component="img"
                    className="game-card-media"
                    image={game.image}
                    alt={game.name}
                />
                <CardContent className="game-card-content">
                    <Typography gutterBottom variant="h5" component="div">
                        {game.name}
                    </Typography>
                    <List>
                        {game.attributes.map((attr, index) => (
                            <ListItem key={index} disablePadding>
                                <ListItemText primary={attr}/>
                            </ListItem>
                        ))}
                    </List>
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
            <Dialog open={cartOpen} onClose={handleCloseCart} maxWidth="sm" fullWidth>
                <DialogTitle>Added to your cart!</DialogTitle>
                <DialogContent>
                    <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
                        <img
                            src={game.image}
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
            <Dialog open={open} onClose={handleCloseInfo} maxWidth="sm" fullWidth>
                <DialogTitle>{game.name} Details</DialogTitle>
                <DialogContent>
                    {loading ? (
                        <CircularProgress/>
                    ) : details ? (
                        details.error ? (
                            <Typography color="error">{details.error}</Typography>
                        ) : (
                            <div>
                                <Typography variant="body1">
                                    <strong>Description:</strong> {details.description}
                                </Typography>
                                <Typography variant="body1">
                                    <strong>Release Date:</strong> {details.releaseDate}
                                </Typography>
                                <Typography variant="body1">
                                    <strong>Developer:</strong> {details.developer}
                                </Typography>
                                <Typography variant="body1">
                                    <strong>Genre:</strong> {details.genre}
                                </Typography>
                            </div>
                        )
                    ) : null}
                </DialogContent>
            </Dialog>
        </>
    );
};