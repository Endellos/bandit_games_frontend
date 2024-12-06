// import "./Home.scss";
// import { useContext, useEffect, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import { useMutation } from "@tanstack/react-query";
// import { jwtDecode } from "jwt-decode";
// import SecurityContext from "../context/SecurityContext.ts";
// import { sendPlayerToLobby } from "../services/sendPlayerToLobby.ts";
// import battleshipImage from "../assets/battleship-image.jpeg";
// import secondBattleshipImage from "../assets/Battleships.jpeg";
// import bismarckImage from "../assets/Bismarck Ship.jpeg";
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
//     let userId: string | null = null;
//
//     if (authToken) {
//         const decodedToken = jwtDecode<DecodedToken>(authToken);
//         userId = decodedToken?.sub;
//         console.log("User ID from token:", userId);
//     } else {
//         console.log("No authToken found in localStorage");
//     }
//
//     const { mutate: handlePlayNowClick } = useMutation({
//         mutationFn: async () => {
//             if (!userId) {
//                 throw new Error("User ID is missing.");
//             }
//             return sendPlayerToLobby(userId, 5);
//         },
//         onSuccess: (response: boolean) => {
//             console.log("Player was sent to lobby?: " + response);
//         },
//         onError: (error: Error) => {
//             console.error("Error performing action:", error.message);
//         },
//     });
//
//     const hasRole = useCallback(
//         (role: string) => loggedInUser?.roles.includes(role),
//         [loggedInUser]
//     );
//
//     useEffect(() => {
//
//         if(loggedInUser && !localStorage.getItem("alreadyRedirected")) {
//
//             localStorage.setItem("alreadyRedirected", "yes")
//             if (hasRole("normal-player")) {
//                 console.log("Redirecting to /profile for normal player");
//                 navigate("/profile");
//             } else if (hasRole("admin")) {
//                 console.log("Redirecting to /analytics for admin");
//                 navigate("/statistics");
//             } else {
//                 console.log("User role is undefined or unsupported");
//             }
//         }
//     }, [loggedInUser, navigate, hasRole]);
//
//     const handleLogin = () => {
//         if (authToken || loggedInUser) {
//             handlePlayNowClick();
//         } else {
//             console.log("Logging in...");
//             login();
//         }
//     };
//
//     return (
//         <div className="home">
//             <div className="landingPageBox">
//                 <div className="imageContainer">
//                     <img
//                         src={battleshipImage}
//                         alt="Battleship Game"
//                         className="battleshipImage"
//                     />
//                     <img
//                         src={bismarckImage}
//                         alt="Bismarck Ship"
//                         className="battleshipImage"
//                     />
//                     <img
//                         src={secondBattleshipImage}
//                         alt="Another Battleship Game"
//                         className="battleshipImage"
//                     />
//                 </div>
//                 <h1 className="title">Welcome to Bandit Online Games!</h1>
//                 <p className="subtitle">
//                     Join the largest board game community and challenge your friends online.
//                 </p>
//                 <button
//                     className="playNowButton"
//                     onClick={handleLogin}
//                 >
//                     Play BattleShip Now!
//                 </button>
//             </div>
//         </div>
//     );
// };
//
// export default Home;




























import "./Home.scss"
import { useContext, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { jwtDecode } from "jwt-decode";
import SecurityContext from "../context/SecurityContext.ts";
import { sendPlayerToLobby } from "../services/sendPlayerToLobby.ts";
import battleshipImage from "../assets/battleship-image.jpeg";
import secondBattleshipImage from "../assets/Battleships.jpeg";
import bismarckImage from "../assets/Bismarck Ship.jpeg";
import { getGameId } from "../services/getGameId.ts";

interface DecodedToken {
    sub: string;
}


const Home = () => {
    const { login, loggedInUser } = useContext(SecurityContext);
    const navigate = useNavigate();
    const authToken = localStorage.getItem("authToken");

    let userId: string | null = null;

    if (authToken) {
        const decodedToken = jwtDecode<DecodedToken>(authToken);
        userId = decodedToken?.sub;
        console.log("User ID from token:", userId);
    } else {
        console.log("No authToken found in localStorage");
    }

    // Only run the query if userId exists
    const { isError, data: gameId } = useQuery({
        queryKey: ['gameId', 'Battleship'],
        queryFn: () => getGameId('Battleship'),
        enabled: !!userId,  // Only run this query if userId is available
    });


    if (isError) {
        console.log("GameId could not be found");
    }

    const { mutate: handlePlayNowClick } = useMutation({
        mutationFn: async () => {
            if (!userId || !gameId) {
                throw new Error("User ID or Game ID is missing.");
            }
            return sendPlayerToLobby(userId, gameId);
        },
        onSuccess: (response: boolean) => {
            console.log("Player was sent to lobby?: " + response);
        },
        onError: (error: Error) => {
            console.error("Error performing action:", error.message);
        },
    });

    const hasRole = useCallback(
        (role: string) => loggedInUser?.roles.includes(role),
        [loggedInUser]
    );

    useEffect(() => {
        if (loggedInUser && !localStorage.getItem("alreadyRedirected")) {
            localStorage.setItem("alreadyRedirected", "yes");
            if (hasRole("normal-player")) {
                console.log("Redirecting to /profile for normal player");
                navigate("/profile");
            } else if (hasRole("admin")) {
                console.log("Redirecting to /analytics for admin");
                navigate("/statistics");
            } else {
                console.log("User role is undefined or unsupported");
            }
        }
    }, [loggedInUser, navigate, hasRole]);

    const handleLogin = () => {
        if (authToken || loggedInUser) {
            handlePlayNowClick();
        } else {
            console.log("Logging in...");
            login();
        }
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
                <p className="subtitle">
                    Join the largest board game community and challenge your friends online.
                </p>
                <button
                    className="playNowButton"
                    id={gameId} // Dynamically set the button ID if the game ID is available
                    onClick={handleLogin}
                >
                    Play BattleShip Now!
                </button>
            </div>
        </div>
    );
};

export default Home;
