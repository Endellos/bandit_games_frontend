import React, {useContext, useEffect, useState} from "react";
import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    CardMedia,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Typography,
} from "@mui/material";
// import {useNavigate} from "react-router-dom";
import Game from "../model/Game.ts";
import {useGame} from "../hooks/useGames";
import {getGameImage} from "../utils/gameImageMapping.ts";
import {useCart} from "../hooks/useCart.ts";
import ChildFriendlyIcon from "@mui/icons-material/ChildFriendly";
import StarIcon from "@mui/icons-material/Star";
import PeopleIcon from "@mui/icons-material/People";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InfoIcon from '@mui/icons-material/Info';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import usePlayNow from "../hooks/usePlayNow.ts";
import WaitingInLobbyPopUp from "./waitingInLobbyPopUp/WaitingInLobbyPopUp.tsx";
import {useLeaveLobby} from "../hooks/useLeaveLobby.ts";
import SecurityContext from "../context/SecurityContext.ts";
import ListOfFriendsPopUp from "./listOfFriendsPopUp/ListOfFriendsPopUp.tsx";
import {useFriendsToPlayWith} from "../hooks/useFriendsToPlayWith.ts";

interface GameCardProps {
    game: Game;
    context?: "store" | "library"; // Prop for differentiating between store and library
    setCartVisible?: React.Dispatch<React.SetStateAction<boolean>>; // Prop for toggling cart visibility
}

export const GameCard = ({game, context = 'store', setCartVisible}: GameCardProps) => {

    const {loggedInUser} = useContext(SecurityContext);
    const [openInfoDialog, setOpenInfoDialog] = useState(false);
    const [openCartDialog, setOpenCartDialog] = useState(false);
    const {data: gameDetails, isLoading} = useGame(game.id);
    const {cart, addToCart} = useCart(); // Use the cart context
    // const navigate = useNavigate();
    const gameImage = getGameImage(game.name);
    const isInCart = cart.some((item) => item.id === game.id);
    const {handlePlayNow, showPopup, setShowPopup} = usePlayNow(game.id);
    const [showPlayWithFriendsPopUp, setShowPlayWithFriendsPopUp] = useState(false);
    const {mutateAsync} = useLeaveLobby(loggedInUser?.userId || "");
    const {mutate, data: friends} = useFriendsToPlayWith(loggedInUser?.userId || "", game.id);
    // const handleCardClick = () => {
    //     navigate(`/store/${game.name}`);
    // };


    useEffect(() => {
        if (loggedInUser?.userId && game.id) {
            mutate();
        }
    }, [loggedInUser?.userId, game.id, mutate]);

    const handlePlayWithFriends = () => {
        setShowPlayWithFriendsPopUp(true);
    };

    const handleAddToCartClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!cart.find((item) => item.id === game.id)) {
            addToCart(game);
            setOpenCartDialog(true);
        }
    };

    const handleClose = async () => {
        setShowPopup(false);
        await mutateAsync();
    }

    const handlePlayWithFriendsPopUpClose = async () => {
        setShowPlayWithFriendsPopUp(false);
    }

    const handleViewCart = () => {
        setOpenCartDialog(false);
        setCartVisible?.(true);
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
                // onClick={context === 'store' ? handleCardClick : undefined}
                sx={{
                    flex: "0 0 300px",
                    maxWidth: "300px",
                    minWidth: "300px",
                    margin: "20px",
                    padding: "20px",
                    boxShadow: "0 4px 15px rgba(255, 215, 0, 0.1)",
                    borderRadius: "20px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    backgroundColor: "#2A2A2A",  // Lighter dark shade
                    border: "1px solid rgba(255, 215, 0, 0.15)", // Subtle gold border
                    transition: "all 0.3s ease",
                    '&:hover': {
                        transform: "translateY(-5px)",
                        boxShadow: "0 8px 20px rgba(255, 215, 0, 0.2)", // Enhanced gold glow on hover
                        backgroundColor: "#2A2A2A"  // Slightly lighter on hover
                    }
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
                    <Typography gutterBottom variant="h5" component="div" sx={{color: '#FFD700'}}>
                        {game.name}
                    </Typography>
                    {context === 'store' && (
                        <Typography variant="h6" sx={{color: '#E5C100'}}>
                            {game.price}
                        </Typography>
                    )}
                </CardContent>
                <CardActions sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "10px",
                    width: "100%",
                }}>
                    {context === 'store' ? (
                        <>
                            <Button
                                size="medium"
                                variant="contained"
                                color="primary"
                                startIcon={<ShoppingCartIcon/>}
                                onClick={handleAddToCartClick}
                                disabled={isInCart} // Disable button if already in cart
                                sx={{
                                    width: "80%",
                                    maxWidth: "250px",
                                    height: "45px",
                                    backgroundColor: '#FFD700',
                                    color: '#000000',
                                    '&:hover': {
                                        backgroundColor: '#E5C100',
                                    },
                                    '&.Mui-disabled': {
                                        backgroundColor: '#4A4A4A',
                                        color: '#888888'
                                    }
                                }}
                            >
                                {isInCart ? "In Cart" : "Add to Cart"}
                            </Button>
                            <Button
                                size="medium"
                                variant="outlined"
                                color="secondary"
                                onClick={handleInfoClick}
                                startIcon={<InfoIcon/>}
                                sx={{
                                    width: "80%",
                                    maxWidth: "250px",
                                    height: "45px",
                                    borderColor: '#FFD700',
                                    color: '#FFD700',
                                    '&:hover': {
                                        borderColor: '#E5C100',
                                        color: '#E5C100',
                                        backgroundColor: 'rgba(255, 215, 0, 0.1)'
                                    }
                                }}
                            >
                                Info
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                size="medium"
                                variant="contained"
                                color="primary"
                                onClick={handlePlayNow}
                                sx={{
                                    width: "80%",
                                    maxWidth: "250px",
                                    height: "45px",
                                }}
                            >
                                Play Now
                            </Button>
                            <WaitingInLobbyPopUp open={showPopup} onClose={() => handleClose()}/>
                            <Button
                                size="medium"
                                variant="contained"
                                color="secondary"
                                onClick={handlePlayWithFriends}
                                sx={{
                                    width: "80%",
                                    maxWidth: "250px",
                                    height: "45px",
                                }}
                            >
                                Play with Friends
                            </Button>
                            <ListOfFriendsPopUp open={showPlayWithFriendsPopUp}
                                                onClose={() => handlePlayWithFriendsPopUpClose()} friends={friends}
                                                gameId={game.id}></ListOfFriendsPopUp>
                            <Button
                                size="medium"
                                variant="outlined"
                                color="info"
                                startIcon={<InfoIcon/>}
                                onClick={handleInfoClick}
                                sx={{
                                    width: "80%",
                                    maxWidth: "250px",
                                    height: "45px",
                                }}
                            >
                                Info
                            </Button>
                        </>
                    )}
                </CardActions>
            </Card>

            {/* Add to Cart Pop-Up */}
            {context === 'store' && (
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
                            startIcon={<ArrowBackIcon/>}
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
                            endIcon={<ArrowForwardIcon/>}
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
            )}

            {/* Info Pop-Up Dialog */}
            <Dialog open={openInfoDialog} onClose={handleCloseInfo} maxWidth="sm" fullWidth>
                <DialogTitle>
                    <Typography
                        variant="h4"
                        sx={{fontWeight: "bold", textAlign: "center"}}
                    >
                        {game?.name} Details
                    </Typography>
                </DialogTitle>
                <DialogContent>
                    {isLoading ? (
                        <Typography sx={{textAlign: "center", marginTop: "20px"}}>
                            Loading details...
                        </Typography>
                    ) : gameDetails ? (
                        <CardContent
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                padding: "20px",
                            }}
                        >
                            {/* Description */}
                            <Typography variant="body1" sx={{marginBottom: "10px"}}>
                                {gameDetails?.description}
                            </Typography>
                            <Divider sx={{marginY: "10px"}}/>

                            {/* Game Meta Details */}
                            <Box sx={{display: "flex", flexDirection: "column", gap: 1}}>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                    <PeopleIcon/>
                                    <Typography variant="body1">
                                        Genre: <strong>{gameDetails?.genre}</strong>
                                    </Typography>
                                </Box>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                    <CalendarTodayIcon/>
                                    <Typography variant="body1">
                                        Released: {" "}
                                        <strong>
                                            {new Date(gameDetails?.releaseDate ?? "").toLocaleDateString()}
                                        </strong>
                                    </Typography>
                                </Box>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                    <StarIcon sx={{color: "#FFC107"}}/>
                                    <Typography variant="body1">
                                        Rating: <strong>{gameDetails?.rating} / 5</strong>
                                    </Typography>
                                </Box>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                    <ChildFriendlyIcon sx={{color: "#FF5722"}}/>
                                    <Typography variant="body1">
                                        Age Limit: <strong>{gameDetails?.ageLimit}+</strong>
                                    </Typography>
                                </Box>
                                {context === 'store' && (
                                    <Box>
                                        <Typography variant="h4" color="primary" fontWeight="bold">
                                            {gameDetails?.price}
                                        </Typography>
                                    </Box>
                                )}
                            </Box>
                        </CardContent>
                    ) : (
                        <Typography
                            color="error"
                            sx={{textAlign: "center", marginTop: "20px"}}
                        >
                            Failed to load game details
                        </Typography>
                    )}
                </DialogContent>
                <DialogActions sx={{justifyContent: "center", padding: "20px"}}>
                    <Button
                        onClick={handleCloseInfo}
                        variant="contained"
                        color="primary"
                        endIcon={<CloseIcon/>}
                        sx={{padding: "10px 20px", fontSize: "16px", fontWeight: "bold"}}
                    >
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

