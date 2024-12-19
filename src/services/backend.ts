import axios from "axios";
import {addAccessTokenToAuthHeader, getToken} from "./auth.ts";
import Game from "../model/Game.ts";


const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL
const KEYCLOAK_URL: string = import.meta.env.VITE_KC_URL

const token = getToken() || undefined;  // Convert null to undefined if no token exists
addAccessTokenToAuthHeader(token); // Add the token to the default axios headers if it exists


const fetchWithRetry = async (url: string, retries = 3, delay = 1000): Promise<any> => {
    for (let attempt = 0; attempt < retries; attempt++) {
        try {
            const response = await axios.get(url, {headers: {Authorization: `Bearer ${getToken()}`}});
            return response.data;
        } catch (error) {
            console.error(`Attempt ${attempt + 1} failed. Retrying...`);
            if (attempt === retries - 1) throw error;
            await new Promise((resolve) => setTimeout(resolve, delay)); // Wait before retrying
        }
    }
};

export async function fetchUserProfile(userId: string) {
    try {
        const accessToken = getToken();
        if (!accessToken) {
            throw new Error('Access token is missing.');
        }

        // Use fetchWithRetry to handle retry logic
        return await fetchWithRetry(`${BACKEND_CORE_URL}/user/${userId}`, 3, 1000); // Return user profile data
    } catch (error) {
        console.error('Failed to fetch user profile after retries:', error);
        throw error; // Throw the error after retries fail
    }
}

export const fetchGameById = async (name: string): Promise<Game> => {
    const response = await axios.get(`${BACKEND_CORE_URL}/store/single-games/name/${name}`);
    const game = response.data;

    return {
        id: game.id,
        name: game.name,
        description: game.description,
        genre: game.genre,
        price: `$${Number(game.price).toFixed(2)}`, // Ensure price is a number
        releaseDate: game.releaseDate,
        rating: game.rating,
        ageLimit: game.ageLimit,
    };
};

export const fetchGames = async (): Promise<Game[]> => {
    const response = await axios.get(`${BACKEND_CORE_URL}/store/all-games`);
    return response.data.map((game: Game) => ({
        id: game.id,
        name: game.name,
        description: game.description,
        genre: game.genre,
        price: `$${Number(game.price).toFixed(2)}`, // Ensure price is a number
        releaseDate: game.releaseDate,
        rating: game.rating,
        ageLimit: game.ageLimit,
    }));
};


export const uploadGameMetadata = async (gameData: {
    name: string;
    description: string;
    genre: string;
    price: number;
    releaseDate: string;
    rating: number;
    ageLimit: number;
}): Promise<Game> => {
    const accessToken = getToken();

    if (!accessToken) {
        throw new Error("Access token is missing. Please log in again.");
    }

    try {
        const response = await axios.post(
            `${BACKEND_CORE_URL}/store/uploadGameMetadata`,
            gameData,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error uploading game metadata:", error);
        throw error;
    }
};

export const fetchKeycloakUserInfo = async (accessToken: string) => {
    try {
        const response = await axios.get(
            `${KEYCLOAK_URL}/realms/BG/protocol/openid-connect/userinfo`,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Failed to fetch Keycloak user info", error);
        throw error;
    }
};

export const registerUserInBackend = async (keycloakUser: any, accessToken: string) => {
    try {
        const payload = {
            userId: keycloakUser.sub,
            username: keycloakUser.preferred_username,
            email: keycloakUser.email,
            firstName: keycloakUser.given_name || "",
            lastName: keycloakUser.family_name || "",
        };

        await axios.post(
            `${BACKEND_CORE_URL}/user/signup`,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            }
        );
        console.log("User successfully registered in backend.");
    } catch (error) {
        console.error("Failed to register user in backend", error);
        throw error;
    }
};
