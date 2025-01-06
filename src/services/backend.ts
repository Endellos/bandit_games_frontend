import axios from "axios";
// import {addAccessTokenToAuthHeader, getToken} from "./auth.ts";
import Game from "../model/Game.ts";
import {addAccessTokenToAuthHeader, getToken} from "./auth.ts";


const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL
const KEYCLOAK_URL: string = import.meta.env.VITE_KC_URL

const token = getToken() || undefined;  // Convert null to undefined if no token exists
addAccessTokenToAuthHeader(token); // Add the token to the default axios headers if it exists


const fetchWithRetry = async (url: string, retries = 3, delay = 1000): Promise<any> => {
    for (let attempt = 0; attempt < retries; attempt++) {
        try {
            const response = await axios.get(url);
            return response.data;
        } catch (error) {
            console.error(`Attempt ${attempt + 1} failed. Retrying...`);
            if (attempt === retries - 1) throw error;
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
    }
};

export async function fetchUserProfile(userId: string) {
    try {
        return await fetchWithRetry(`${BACKEND_CORE_URL}/user/${userId}`, 3, 1000);
    } catch (error) {
        console.error('Failed to fetch user profile after retries:', error);
        throw error;
    }
}

export const fetchGameById = async (id: string): Promise<Game> => {
    const response = await axios.get(`${BACKEND_CORE_URL}/store/single-games/id/${id}`);
    const game = response.data;
    return formatGameResponse(game);
};

export const fetchGameByName = async (name: string): Promise<Game> => {
    const response = await axios.get(`${BACKEND_CORE_URL}/store/single-games/name/${name}`);
    const game = response.data;
    return formatGameResponse(game);
};

export const fetchGames = async (): Promise<Game[]> => {
    const response = await axios.get(`${BACKEND_CORE_URL}/store/all-games`);
    return response.data.map(formatGameResponse);
};

export const fetchPurchasedGames = async (userId: string | undefined): Promise<Game[]> => {
    if (!userId) throw new Error('User not authenticated');

    try {
        const userResponse = await axios.get(`${BACKEND_CORE_URL}/user/${userId}`);
        const userData = userResponse.data;

        const purchasedGameNames = Object.keys(userData.gameAchievements || {})
            .map((key) => {
                const match = key.match(/gameName=([\w\s]+)/);
                return match ? match[1].trim() : null;
            })
            .filter((name): name is string => name !== null);

        const allGames = await fetchGames();
        return allGames.filter((game) => purchasedGameNames.includes(game.name));
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) return [];
        throw error;
    }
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
    try {
        const response = await axios.post(
            `${BACKEND_CORE_URL}/store/uploadGameMetadata`,
            gameData
        );
        return response.data;
    } catch (error) {
        console.error("Error uploading game metadata:", error);
        throw error;
    }
};

export const uploadAchievements = async (achievements: {
    achievements: Array<{
        gameName: string;
        name: string;
        description: string;
        criteria: Array<{
            key: string;
            operator: string;
            value: number;
        }>;
        rewardPoints: number;
    }>;
}): Promise<any> => {
    try {
        const response = await axios.post(
            `${BACKEND_CORE_URL}/achievement/add`,
            achievements
        );
        return response.data;
    } catch (error) {
        console.error("Error uploading achievements:", error);
        throw error;
    }
};


export const fetchKeycloakUserInfo = async () => {
    try {
        const response = await axios.get(
            `${KEYCLOAK_URL}/realms/BG/protocol/openid-connect/userinfo`
        );
        return response.data;
    } catch (error) {
        console.error("Failed to fetch Keycloak user info", error);
        throw error;
    }
};


export const registerUserInBackend = async (keycloakUser: any) => {
    try {
        const payload = {
            userId: keycloakUser.sub,
            username: keycloakUser.preferred_username,
            email: keycloakUser.email,
            firstName: keycloakUser.given_name || "",
            lastName: keycloakUser.family_name || "",
        };

        await axios.post(`${BACKEND_CORE_URL}/user/signup`, payload);
        console.log("User successfully registered in backend.");
    } catch (error) {
        console.error("Failed to register user in backend", error);
        throw error;
    }
};

const formatGameResponse = (game: any): Game => ({
    id: game.id,
    name: game.name,
    description: game.description,
    genre: game.genre,
    price: `$${Number(game.price).toFixed(2)}`,
    releaseDate: game.releaseDate,
    rating: game.rating,
    ageLimit: game.ageLimit,
});