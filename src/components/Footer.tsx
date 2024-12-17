import {AppBar, Toolbar, Typography} from "@mui/material";

const Footer = () => (
    <AppBar
        position="fixed"
        elevation={5}
        sx={{
            top: "auto",
            bottom: 0,
            background: "linear-gradient(90deg, #000000, #1A1A1A)", // Dark black to gray gradient
        }}
    >
        <Toolbar sx={{justifyContent: "center"}}>
            <Typography
                variant="body2"
                sx={{
                    fontWeight: "bold",
                    letterSpacing: "0.5px",
                    color: "#FFD700",
                    fontFamily: "Raleway, sans-serif",
                }}
            >
                © {new Date().getFullYear()} Bandit Games. All rights reserved.
            </Typography>
        </Toolbar>
    </AppBar>
);

export default Footer;
