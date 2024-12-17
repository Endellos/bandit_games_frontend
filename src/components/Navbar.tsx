import {useContext} from "react";
import {useNavigate} from "react-router-dom";
import {AppBar, Box, Button, IconButton, Toolbar, Typography} from "@mui/material";
import SecurityContext from "../context/SecurityContext.ts";

export const Navbar = () => {
    const navigate = useNavigate();
    const {logout, login, register, loggedInUser} = useContext(SecurityContext);
    const hasRole = (role: string) => loggedInUser?.roles.includes(role);

    return (
        <AppBar position="fixed" color="primary" elevation={5} sx={{
            background: "linear-gradient(90deg, #1A1A1A, #000000)", // Dark gray to black gradient
            color: "#FFD700",
        }}>
            <Toolbar>
                <IconButton
                    edge="start"
                    color="inherit"
                    aria-label="logo"
                    onClick={() => navigate("/")}
                    sx={{
                        mr: 2,
                    }}

                >
                    <img src="/src/assets/logo.png" alt="Logo" style={{width: 80, height: 80}}/>
                </IconButton>
                <Typography variant="h6" component="div" sx={{
                    flexGrow: 1, fontWeight: "bold", letterSpacing: "1px", fontFamily: "Nunito, sans-serif",
                }}>
                    Bandit Online Games
                </Typography>
                <Box sx={{display: "flex", gap: 2}}>
                    {loggedInUser ? (
                        <>
                            <Button color="inherit" onClick={() => navigate("/store")} sx={{
                                "&:hover": {backgroundColor: "rgba(255, 255, 255, 0.1)"},
                                fontFamily: "Nunito, sans-serif",

                            }}>
                                Game Store
                            </Button>
                            {hasRole("normal-player") && !hasRole("admin") && (
                                <Button color="inherit" onClick={() => navigate("/profile")} sx={{
                                    "&:hover": {backgroundColor: "rgba(255, 255, 255, 0.1)"},
                                    fontFamily: "Nunito, sans-serif",

                                }}>
                                    My Profile
                                </Button>
                            )}

                            {hasRole("admin") && (
                                <>
                                    <Button color="inherit" onClick={() => navigate("/statistics")} sx={{
                                        "&:hover": {backgroundColor: "rgba(255, 255, 255, 0.1)"},
                                        fontFamily: "Nunito, sans-serif",

                                    }}>
                                        Statistics
                                    </Button>
                                    <Button color="inherit" onClick={() => navigate("/analytics")} sx={{
                                        "&:hover": {backgroundColor: "rgba(255, 255, 255, 0.1)"},
                                        fontFamily: "Nunito, sans-serif",

                                    }}>
                                        Analytics
                                    </Button>
                                    <Button color="inherit" onClick={() => navigate("/predictions")} sx={{
                                        "&:hover": {backgroundColor: "rgba(255, 255, 255, 0.1)"},
                                        fontFamily: "Nunito, sans-serif",

                                    }}>
                                        Predictions
                                    </Button>
                                    <Button color="inherit" onClick={() => navigate("/add-game")} sx={{
                                        "&:hover": {backgroundColor: "rgba(255, 255, 255, 0.1)"},
                                        fontFamily: "Nunito, sans-serif",

                                    }}>
                                        Add New Game
                                    </Button>
                                </>
                            )}
                            <Typography variant="body1" sx={{
                                mr: 2, fontFamily: "Nunito, sans-serif",
                            }}>
                                Hello, {loggedInUser.name}
                            </Typography>
                            <Button color="inherit" onClick={() => logout(() => navigate("/"))} sx={{
                                "&:hover": {backgroundColor: "rgba(255, 255, 255, 0.1)"},
                                fontFamily: "Nunito, sans-serif",

                            }}>
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button color="inherit" onClick={() => login()} sx={{
                                "&:hover": {backgroundColor: "rgba(255, 255, 255, 0.1)"},
                                fontFamily: "Nunito, sans-serif",

                            }}>
                                Log In
                            </Button>
                            <Button color="inherit" onClick={() => register()} sx={{
                                "&:hover": {backgroundColor: "rgba(255, 255, 255, 0.1)"},
                                fontFamily: "Nunito, sans-serif",

                            }}>
                                Sign Up
                            </Button>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};