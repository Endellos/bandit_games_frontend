import "./Navbar.scss";
import {useNavigate} from "react-router-dom";
import {navigateToAnalytics, navigateToSignIn, navigateToSignUp, navigateToStore,} from "./Navigation.ts";

const animations = ["colorBounce", "spinScale", "wigglePop"];

export const Navbar = () => {
    const navigate = useNavigate();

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
                <button className="nav-button" onClick={() => navigateToStore(navigate)}>
                    Game Store
                </button>
                <button className="nav-button" onClick={() => navigateToAnalytics(navigate)}>
                    Game Analytics
                </button>
                <button className="nav-button" onClick={() => navigateToSignIn(navigate)}>
                    Log In
                </button>
                <button className="nav-button" onClick={() => navigateToSignUp(navigate)}>
                    Sign Up
                </button>
            </div>
        </div>
    );
};