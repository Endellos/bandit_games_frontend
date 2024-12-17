import "./Home.scss";
import {useCallback, useContext, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {useMutation, useQuery} from "@tanstack/react-query";
import {jwtDecode} from "jwt-decode";
import SecurityContext from "../context/SecurityContext.ts";
import {sendPlayerToLobby} from "../services/sendPlayerToLobby.ts";
import {getGameId} from "../services/getGameId.ts";
import {Box, Button, Typography} from "@mui/material";

interface DecodedToken {
    sub: string;
}

const HomePage = () => {
    const {login, loggedInUser} = useContext(SecurityContext);
    const navigate = useNavigate();
    const authToken = localStorage.getItem("authToken");

    const userId = authToken ? jwtDecode<DecodedToken>(authToken)?.sub : null;
    console.log(userId ? `User ID from token: ${userId}` : "No authToken found in localStorage");

    const {isError, data: gameId} = useQuery({
        queryKey: ['gameId', 'Battleship'],
        queryFn: () => getGameId('Battleship'),
        enabled: !!userId,
    });

    if (isError) console.log("GameId could not be found");

    const {mutate: handlePlayNowClick} = useMutation({
        mutationFn: async () => {
            if (!userId || !gameId) throw new Error("User ID or Game ID is missing.");
            return sendPlayerToLobby(userId, gameId);
        },
        onSuccess: (response: boolean) => console.log("Player was sent to lobby?: " + response),
        onError: (error: Error) => console.error("Error performing action:", error.message),
    });

    const hasRole = useCallback((role: string) => loggedInUser?.roles.includes(role), [loggedInUser]);

    useEffect(() => {
        if (loggedInUser && !localStorage.getItem("alreadyRedirected")) {
            localStorage.setItem("alreadyRedirected", "yes");
            if (hasRole("normal-player")) navigate("/profile");
            else if (hasRole("admin")) navigate("/statistics");
        }
    }, [loggedInUser, navigate, hasRole]);


    const handleLogin = () => {
        if (authToken || loggedInUser) {
            handlePlayNowClick();
        } else {
            login();
        }
    };

    return (
        <Box
            sx={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "100vh",
                width: "100vw",
                backgroundImage: `url('/src/assets/battleship-1.png')`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
                textAlign: "center",
                color: "#fff",
                overflow: "hidden",
                "::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9))",
                    zIndex: 1,
                },
            }}
        >
            <Box sx={{
                position: "relative",
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
            }}>
                {/* Image Container */}
                {/*<Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "20px",
                        marginBottom: "20px",
                        flexWrap: "wrap",
                    }}
                >
                    <img
                        src={battleshipImage}
                        alt="Battleship Game"
                        style={{
                            width: "40%",
                            maxWidth: "300px",
                            borderRadius: "10px",
                            zIndex: 2,
                        }}
                    />
                    <img
                        src={bismarckImage}
                        alt="Bismarck Ship"
                        style={{
                            width: "40%",
                            maxWidth: "300px",
                            borderRadius: "10px",
                            zIndex: 2,
                        }}
                    />
                    <img
                        src={secondBattleshipImage}
                        alt="Another Battleship Game"
                        style={{
                            width: "40%",
                            maxWidth: "300px",
                            borderRadius: "10px",
                            zIndex: 2,
                        }}
                    />
                </Box>
*/}
                {/* Title */}
                <Typography
                    variant="h3"
                    sx={{
                        fontWeight: "bold",
                        marginBottom: "20px",
                        color: "#fff",
                    }}
                >
                    Welcome to Bandit Online Games!
                </Typography>

                {/* Subtitle */}
                <Typography
                    variant="h6"
                    sx={{
                        color: "#ddd",
                        marginBottom: "40px",
                    }}
                >
                    Join the largest board game community and challenge your friends online.
                </Typography>

                <Button
                    onClick={handleLogin}
                    variant="contained"
                    sx={{
                        backgroundColor: "#ff5722",
                        color: "#fff",
                        padding: "15px 50px",
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        borderRadius: "8px",
                        boxShadow: "0 5px 15px rgba(255, 87, 34, 0.5)",
                        transition: "all 0.3s ease-in-out",
                        "&:hover": {
                            backgroundColor: "#ff784e",
                            transform: "scale(1.05)",
                            boxShadow: "0 10px 20px rgba(255, 87, 34, 0.7)",
                        },
                    }}
                >
                    Play BattleShip Now!
                </Button>
            </Box>
        </Box>
    );
};

export default HomePage;
