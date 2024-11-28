import "./Home.scss";
import {useContext, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import SecurityContext from "../context/SecurityContext.ts";

export const Home = () => {
    const {login, loggedInUser} = useContext(SecurityContext); // Access the login function and user state
    const navigate = useNavigate();

    // Watch for `loggedInUser` updates and redirect to store page
    useEffect(() => {
        if (loggedInUser) {
            console.log("User logged in, redirecting to /store");
            navigate("/store");
        }
    }, [loggedInUser, navigate]); // Dependency array ensures this runs when `loggedInUser` changes

    const handleLogin = () => {
        console.log("Logging in...");
        login(); // Perform login, the effect will handle redirection
    };

    return (
        <div className="home">
            <div className="landingPageBox">
                <h1 className="title">Welcome to Bandit Online Games!</h1>
                <p className="subtitle">Join the largest board game community and challenge your friends online.</p>
                <button
                    className="playNowButton"
                    onClick={handleLogin}
                >
                    Play Now
                </button>
            </div>
        </div>
    );
};
