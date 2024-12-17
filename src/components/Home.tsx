// import "./Home.scss";
// import { useContext, useEffect, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import { useMutation, useQuery } from "@tanstack/react-query";
// import { jwtDecode } from "jwt-decode";
// import SecurityContext from "../context/SecurityContext.ts";
// import { sendPlayerToLobby } from "../services/sendPlayerToLobby.ts";
// import battleshipImage from "../assets/battleship-image.jpeg";
// import secondBattleshipImage from "../assets/Battleships.jpeg";
// import bismarckImage from "../assets/Bismarck Ship.jpeg";
// import { getGameId } from "../services/getGameId.ts";
//
// interface DecodedToken {
//     sub: string;
// }
//
// const Home = () => {
//     const { login, loggedInUser } = useContext(SecurityContext);
//     const navigate = useNavigate();
//     const authToken = localStorage.getItem("authToken");
//
//     const userId = authToken ? jwtDecode<DecodedToken>(authToken)?.sub : null;
//     console.log(userId ? `User ID from token: ${userId}` : "No authToken found in localStorage");
//
//     const { isError, data: gameId } = useQuery({
//         queryKey: ['gameId', 'Battleship'],
//         queryFn: () => getGameId('Battleship'),
//         enabled: !!userId,
//     });
//
//     if (isError) console.log("GameId could not be found");
//
//     const { mutate: handlePlayNowClick } = useMutation({
//         mutationFn: async () => {
//             if (!userId || !gameId) throw new Error("User ID or Game ID is missing.");
//             return sendPlayerToLobby(userId, gameId);
//         },
//         onSuccess: (response: boolean) => console.log("Player was sent to lobby?: " + response),
//         onError: (error: Error) => console.error("Error performing action:", error.message),
//     });
//
//     const hasRole = useCallback((role: string) => loggedInUser?.roles.includes(role), [loggedInUser]);
//
//     useEffect(() => {
//         if (loggedInUser && !localStorage.getItem("alreadyRedirected")) {
//             localStorage.setItem("alreadyRedirected", "yes");
//             if (hasRole("normal-player")) navigate("/profile");
//             else if (hasRole("admin")) navigate("/statistics");
//         }
//     }, [loggedInUser, navigate, hasRole]);
//
//
//     const handleLogin = () => {
//         if (authToken || loggedInUser) {
//             handlePlayNowClick();
//         } else {
//             login();
//         }
//     };
//
//     return (
//         <div className="home">
//             <div className="landingPageBox">
//                 <div className="imageContainer">
//                     <img src={battleshipImage} alt="Battleship Game" className="battleshipImage" />
//                     <img src={bismarckImage} alt="Bismarck Ship" className="battleshipImage" />
//                     <img src={secondBattleshipImage} alt="Another Battleship Game" className="battleshipImage" />
//                 </div>
//                 <h1 className="title">Welcome to Bandit Online Games!</h1>
//                 <p className="subtitle">
//                     Join the largest board game community and challenge your friends online.
//                 </p>
//                 <button className="playNowButton" id={gameId} onClick={handleLogin}>
//                     Play BattleShip Now!
//                 </button>
//             </div>
//         </div>
//     );
// };
//
// export default Home;













import "./Home.scss";
import { useContext, useEffect, useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { jwtDecode } from "jwt-decode";
import SecurityContext from "../context/SecurityContext.ts";
import { sendPlayerToLobby } from "../services/sendPlayerToLobby.ts";
import battleshipImage from "../assets/battleship-image.jpeg";
import secondBattleshipImage from "../assets/Battleships.jpeg";
import bismarckImage from "../assets/Bismarck Ship.jpeg";
import { getGameId } from "../services/getGameId.ts";
import WaitingInLobbyPopUp from "./waitingInLobbyPopUp/WaitingInLobbyPopUp.tsx";

interface DecodedToken {
    sub: string;
}

const Home = () => {
    const { login, loggedInUser } = useContext(SecurityContext);
    const navigate = useNavigate();
    const authToken = localStorage.getItem("authToken");

    const [showPopup, setShowPopup] = useState(false); // Popup visibility state

    const userId = authToken ? jwtDecode<DecodedToken>(authToken)?.sub : null;
    console.log(userId ? `User ID from token: ${userId}` : "No authToken found in localStorage");

    const { isError, data: gameId } = useQuery({
        queryKey: ['gameId', 'Battleship'],
        queryFn: () => getGameId('Battleship'),
        enabled: !!userId,
    });

    if (isError) console.log("GameId could not be found");

    const { mutate: handlePlayNowClick } = useMutation({
        mutationFn: async () => {
            if (!userId || !gameId) throw new Error("User ID or Game ID is missing.");
            return sendPlayerToLobby(userId, gameId);
        },
        onSuccess: (response: boolean) => {
            console.log("Player was sent to lobby?: " + response);
            setShowPopup(true); // Show popup on success
        },
        onError: (error: Error) =>{
            console.error("Error performing action:", error.message);
            setShowPopup(true);
        },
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
