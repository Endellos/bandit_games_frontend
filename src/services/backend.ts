import axios from "axios";
// import {addAccessTokenToAuthHeader, getToken} from "./auth.ts";
import Game from "../model/Game.ts";
import {addAccessTokenToAuthHeader, getToken} from "./auth.ts";
import Stripe from 'stripe';

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL
const SECRET_KEY = 'sk_test_51QeB1CAVidmKrgyTeZX4BoMmTzViZf6bysvxYiVC8VTc1xNBKsmOEdChFuKFNonZNTFJqEDlgQFIhpNfKY25E5DM008GY2LbBh'; // Replace with your Stripe secret key
const stripe = new Stripe(SECRET_KEY, {apiVersion: '2024-12-18.acacia'});
const token = getToken() || undefined;  // Convert null to undefined if no token exists
addAccessTokenToAuthHeader(token); // Add the token to the default axios headers if it exists

interface DemographicsData {
    userId: string;
    birthDate: string;
    gender: string;
    country: string;
}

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

// Update user demographics in the backend
export const updateUserDemographics = async (data: DemographicsData) => {
    const token = getToken();
    if (!token) {
        throw new Error('No authorization token found');
    }

    await axios.put(
        `${BACKEND_CORE_URL}/user/update-demographics`,
        data,
        {
            headers: {Authorization: `Bearer ${token}`}
        }
    );
    // Add a small delay to ensure backend processing
    await new Promise(resolve => setTimeout(resolve, 500));

    // Fetch and return the updated profile
    return await fetchUserProfile(data.userId);
};

// Fetch user profile from the backend
export async function fetchUserProfile(userId: string | undefined) {
    try {
        return await fetchWithRetry(`${BACKEND_CORE_URL}/user/id/${userId}`, 3, 1000);
    } catch (error) {
        console.error('Failed to fetch user profile after retries:', error);
        throw error;
    }
}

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

// Fetch a single game by ID
export const fetchGameById = async (id: string): Promise<Game> => {
    const response = await axios.get(`${BACKEND_CORE_URL}/store/single-games/id/${id}`);
    const game = response.data;
    return formatGameResponse(game);
};

// Fetch a single game by name
export const fetchGameByName = async (name: string): Promise<Game> => {
    const response = await axios.get(`${BACKEND_CORE_URL}/store/single-games/name/${name}`);
    const game = response.data;
    return formatGameResponse(game);
};

// Fetch all games from the backend
export const fetchGames = async (): Promise<Game[]> => {
    const response = await axios.get(`${BACKEND_CORE_URL}/store/all-games`);
    return response.data.map(formatGameResponse);
};

// Fetch purchased games for a user
export const fetchPurchasedGames = async (userId: string | undefined): Promise<Game[]> => {
    if (!userId) throw new Error('User not authenticated');

    try {
        const userResponse = await axios.get(`${BACKEND_CORE_URL}/user/id/${userId}`);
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

// Upload game metadata to the backend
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

// Upload achievements to the backend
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

// Add game to user library
export const addGameToLibrary = async (gameId: string, userId: string | undefined): Promise<any> => {
    console.log('Adding game to user library:', {gameId, userId});

    try {
        const response = await axios.post(
            `${BACKEND_CORE_URL}/store/sell`,
            {gameId, userId}, // Send gameId and userId in the request body
            {
                headers: {
                    'Content-Type': 'application/json', // Content-Type is still required
                },
            }
        );
        console.log('Game added to user library successfully:', response.data);
        return response.data;
    } catch (error) {
        console.error('Failed to add game to user library:', error);
        throw new Error('Failed to add game to library.');
    }

};

// Create a payment intent for purchasing games
export const createPaymentIntent = async (
    gameIds: string[],
    amount: number
): Promise<any> => {
    console.log('Creating payment intent for:', {gameIds, amount});

    try {
        // Use Stripe to create a real Payment Intent
        const paymentIntent = await stripe.paymentIntents.create({
            amount, // Amount in cents
            currency: 'usd',
        });

        console.log('Payment intent created:', paymentIntent.client_secret);

        return {
            clientSecret: paymentIntent.client_secret, // Return the real client secret
        };
    } catch (error) {
        console.error('Error creating payment intent:', error);
        throw new Error('Failed to create payment intent.');
    }
};

// Confirm the purchase of games
export const confirmGamePurchase = async (
    gameIds: string[],
    paymentIntentId: string
): Promise<any> => {
    console.log('Confirming game purchase for:', {gameIds, paymentIntentId});

    // Temporary hardcoded response
    return {
        success: true,
        message: 'Game purchase confirmed successfully!',
    };
};

// Search for a user by username
export const searchUserByUsername = async (username: string): Promise<any> => {
    try {
        const response = await axios.get(
            `${BACKEND_CORE_URL}/user/username/${username}`,
            {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error searching for user:', error);
        throw error;
    }
};

// Add a friend
export const addFriend = async (userId: string, friendId: string): Promise<any> => {
    if (!userId || !friendId) {
        throw new Error('Both userId and friendId are required');
    }
    try {
        const response = await axios.post(
            `${BACKEND_CORE_URL}/user/add-friend`,
            {userId, friendId},
            {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error adding friend:', error);
        throw error;
    }
};

// Remove a friend
export const removeFriend = async (userId: string, friendId: string): Promise<any> => {
    try {
        const response = await axios.post(
            `${BACKEND_CORE_URL}/user/remove-friend`,
            {userId, friendId},
            {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error('Error removing friend:', error);
        throw error;
    }
};