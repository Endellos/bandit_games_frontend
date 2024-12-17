import "./Home.scss";
import { useNavigate } from "react-router-dom";
import battleshipImage from "../assets/battleship-image.jpeg";
import secondBattleshipImage from "../assets/Battleships.jpeg";
import bismarckImage from "../assets/Bismarck Ship.jpeg";
import WaitingInLobbyPopUp from "./waitingInLobbyPopUp/WaitingInLobbyPopUp.tsx";
import usePlayNow from "../hooks/usePlayNow.ts";

const Home = () => {
    const navigate = useNavigate();
    const { handleLogin, showPopup, setShowPopup, gameId } = usePlayNow(navigate);

    return (
        <div className="home">
            <div className="landingPageBox">
                <div className="imageContainer">
                    <img src={battleshipImage} alt="Battleship Game" className="battleshipImage" />
                    <img src={bismarckImage} alt="Bismarck Ship" className="battleshipImage" />
                    <img src={secondBattleshipImage} alt="Another Battleship Game" className="battleshipImage" />
                </div>
                <h1 className="title">Welcome to Bandit Online Games!</h1>
                <p className="subtitle">
                    Join the largest board game community and challenge your friends online.
                </p>
                <button className="playNowButton" id={gameId} onClick={handleLogin}>
                    Play BattleShip Now!
                </button>

                <WaitingInLobbyPopUp open={showPopup} onClose={() => setShowPopup(false)} />
            </div>
        </div>
    );
};

export default Home;
