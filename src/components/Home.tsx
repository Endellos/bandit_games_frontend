import "./Home.scss";
import {useContext, useEffect} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import SecurityContext from "../context/SecurityContext.ts";
import battleshipImage from "../assets/battleship-image.jpeg";
import secondBattleshipImage from "../assets/Battleships.jpeg";
import bismarckImage from "../assets/Bismarck Ship.jpeg";

const Home = () => {
    const {login, loggedInUser} = useContext(SecurityContext); // Access the login function and user state
    const navigate = useNavigate();
    const location = useLocation();


    // Helper function to check if the user has a specific role
    const hasRole = (role: string) => {
        return loggedInUser?.roles.includes(role);
    };

    // Watch for `loggedInUser` updates and redirect to store page
    useEffect(() => {
        console.log("User logged in:", loggedInUser);

        if(loggedInUser && !localStorage.getItem("alreadyDirected")) {

            localStorage.setItem("alreadyDirected", "yes");

            if (hasRole("normal-player")) {
                console.log("Redirecting to /store for normal player");
                navigate("/profile");
            } else if (hasRole("admin")) {
                console.log("Redirecting to /admin-dashboard for admin");
                navigate("/analytics");
            } else {
                console.log("User role is undefined or unsupported");
                // Handle unsupported roles if needed
            }
        }
    }, [loggedInUser, navigate, location.pathname]); // Dependency array ensures this runs when `loggedInUser` changes

    const handleLogin = () => {
        console.log("Logging in...");
        login(); // Perform login, the effect will handle redirection
    };

    return (
        <div className="home">
            <div className="landingPageBox">
                <div className="imageContainer">
                    <img
                        src={battleshipImage}
                        alt="Battleship Game"
                        className="battleshipImage"
                    />
                    <img
                        src={bismarckImage}
                        alt="Bismarck Ship"
                        className="battleshipImage"
                    />
                    <img
                        src={secondBattleshipImage}
                        alt="Another Battleship Game"
                        className="battleshipImage"
                    />
                </div>
                <h1 className="title">Welcome to Bandit Online Games!</h1>
                <p className="subtitle">Join the largest board game community and challenge your friends online.</p>
                <button
                    className="playNowButton"
                    onClick={handleLogin}
                >
                    Play BattleShip Now!
                </button>
            </div>
        </div>
    );
};

export default Home;