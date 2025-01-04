import {useContext, useState} from "react";
import {useNavigate} from "react-router-dom";
import {AppBar, Avatar, Box, Button, IconButton, Menu, MenuItem, Toolbar, Typography} from "@mui/material";
import SecurityContext from "../context/SecurityContext.ts";
import logo from '../assets/logo.png';

const Navbar = () => {
    const navigate = useNavigate();
    const {logout, login, register, loggedInUser} = useContext(SecurityContext);
    const hasRole = (role: string) => loggedInUser?.roles.includes(role);

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    // Open profile menu
    const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    // Close profile menu
    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    return (
        <AppBar position="fixed" color="primary" elevation={5} sx={{
            background: "linear-gradient(90deg, #1A1A1A, #000000)", // Dark gray to black gradient
            color: "#FFD700",
        }}>
            <Toolbar>
                {/* Logo */}
                <IconButton
                    edge="start"
                    color="inherit"
                    aria-label="logo"
                    onClick={() => navigate("/")}
                    sx={{mr: 2}}
                >
                    <img src={logo} alt="Logo" style={{width: 80, height: 80}}/>
                </IconButton>

                {/* Title */}
                <Typography variant="h6" component="div" sx={{
                    flexGrow: 1,
                    fontWeight: "bold",
                    letterSpacing: "1px",
                    fontFamily: "Nunito, sans-serif",
                }}>
                    Bandit Online Games
                </Typography>

                {/* Buttons */}
                <Box sx={{display: "flex", gap: 2}}>
                    {loggedInUser ? (
                        <>
                            <Button color="inherit" onClick={() => navigate("/store")}>
                                Game Store
                            </Button>
                            {hasRole("normal-player") && !hasRole("admin") && (
                                <Button color="inherit" onClick={() => navigate("/my-games")}>
                                    My Games
                                </Button>
                            )}

                            {hasRole("normal-player") && !hasRole("admin") && (
                                <Button color="inherit" onClick={() => navigate("/profile")}>
                                    My Profile
                                </Button>
                            )}

                            {hasRole("admin") && (
                                <>
                                    <Button color="inherit" onClick={() => navigate("/statistics")}>
                                        Statistics
                                    </Button>
                                    <Button color="inherit" onClick={() => navigate("/analytics")}>
                                        Analytics
                                    </Button>
                                    <Button color="inherit" onClick={() => navigate("/predictions")}>
                                        Predictions
                                    </Button>
                                    <Button color="inherit" onClick={() => navigate("/add-game")}>
                                        Add New Game
                                    </Button>
                                </>
                            )}

                            {/* ProfilePage Picture and Menu */}
                            <IconButton onClick={handleMenuOpen} color="inherit">
                                <Avatar alt={loggedInUser?.name || "Profile"} src="/src/assets/profile-pic.png"/>
                            </IconButton>

                            {/* Dropdown Menu */}
                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl)}
                                onClose={handleMenuClose}
                            >
                                <MenuItem onClick={() => navigate("/profile")}>My Profile</MenuItem>
                                <MenuItem onClick={() => {
                                    logout(() => navigate("/"));
                                    handleMenuClose();
                                }}>
                                    Logout
                                </MenuItem>
                            </Menu>
                        </>
                    ) : (
                        <>
                            <Button color="inherit" onClick={() => login()}>
                                Log In
                            </Button>
                            <Button color="inherit" onClick={() => register()}>
                                Sign Up
                            </Button>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
