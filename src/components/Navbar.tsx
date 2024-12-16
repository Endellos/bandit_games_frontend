import "./Navbar.scss";
import {useNavigate} from "react-router-dom";
import {useContext} from "react";
import SecurityContext from "../context/SecurityContext.ts";

const animations = ["colorBounce", "spinScale", "wigglePop"];

export const Navbar = () => {
    const navigate = useNavigate();
    const {logout, login, register, loggedInUser} = useContext(SecurityContext); // Access logout, login, register, and loggedInUser
    const hasRole = (role: string) => loggedInUser?.roles.includes(role);

    return (
        <div className="navbar">
            <div className="logo">
                <img src="/src/assets/logo.png" alt="Logo" className="shake-logo"/>
                <span className="logo-text">
                    {"Bandit Online Games".split("").map((letter, index) => (
                        <span
                            key={index}
                            className={`letter ${animations[index % animations.length]}`}
                            style={{animationDelay: `${index * 0.2}s`}}
                        >
                            {letter === " " ? "\u00A0" : letter}
                        </span>
                    ))}
                </span>
            </div>

            <div className="nav-buttons">
                {loggedInUser ? (
                    <>
                        {/* Show only if logged in */}
                        <button
                            className="nav-button"
                            onClick={() => navigate("/store")}
                            style={{cursor: 'pointer'}}
                        >
                            Game Store
                        </button>
                        {/* Show only to normal-player */}
                        {hasRole("normal-player") && !hasRole("admin") && (
                            <button
                                className="nav-button"
                                onClick={() => navigate("/profile")}
                                style={{cursor: 'pointer'}}
                            >
                                My Profile
                            </button>
                        )}
                        {/* Show only to admin users */}
                        {hasRole("admin") && (
                            <button
                                className="nav-button"
                                onClick={() => navigate("/statistics")}
                                style={{cursor: "pointer"}}
                            >
                                Statistics
                            </button>
                        )}


                        {/* Show only to admin users */}
                        {hasRole("admin") && (
                            <button
                                className="nav-button"
                                onClick={() => navigate("/analytics")}
                                style={{cursor: "pointer"}}
                            >
                                Analytics
                            </button>
                        )}


                        {/* Show only to admin users */}
                        {hasRole("admin") && (
                            <button
                                className="nav-button"
                                onClick={() => navigate("/predictions")}
                                style={{cursor: "pointer"}}
                            >
                                Predictions
                            </button>
                        )}

                        {/* Show only to admin users */}
                        {hasRole("admin") && (
                            <button
                                className="nav-button"
                                onClick={() => navigate("/add-game")}
                                style={{cursor: "pointer"}}
                            >
                                Add New Game
                            </button>
                        )}

                        <span className="nav-greeting">Hello, {loggedInUser.name}</span>

                        <button
                            className="nav-button"
                            onClick={() => logout(() => navigate("/"))}  // Wrap the function call
                            style={{cursor: 'pointer'}}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        {/* Show only if not logged in */}
                        <button
                            className="nav-button"
                            onClick={() => login()} // Wrap the function call
                            style={{cursor: 'pointer'}}
                        >
                            Log In
                        </button>
                        <button
                            className="nav-button"
                            onClick={() => register()} // Wrap the function call
                            style={{cursor: 'pointer'}}
                        >
                            Sign Up
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};
