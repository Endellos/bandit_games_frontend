import "./Home.scss";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext.ts";

export const Home = () => {
    const {login} = useContext(SecurityContext); // Access logout, login, register, and loggedInUser


    return (
        <div className="home">
            <div className="landingPageBox">
                <h1 className="title">Welcome to Bandit Online Games!</h1>
                <p className="subtitle">Join the largest board game community and challenge your friends online.</p>
                <button
                    className="playNowButton"
                    onClick={() => login()} // Redirect to sign-up page
                >
                    Play Now
                </button>
            </div>
        </div>
    );
};
