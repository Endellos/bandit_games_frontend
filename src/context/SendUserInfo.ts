import axios from 'axios';
import {getToken} from '../services/auth.ts';
import tokenParsed from "../model/TokenParsed.ts";

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL;

interface UserRegistrationData {
    userId: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
}

// Function to check if the user already exists in the backend
async function checkIfUserExists(userId: string, accessToken: string): Promise<boolean> {
    try {
        const response = await axios.get(`${BACKEND_CORE_URL}/user/${userId}`, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });

        console.log('User exists in backend:', response.data);
        return true; // User exists
    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            console.log('User does not exist in backend.');
            return false; // User does not exist
        }

        console.error('Error checking if user exists:', error);
        throw error; // Re-throw for unexpected errors
    }
}

// Registration function to send user data to the backend
export async function registerUserWithBackend(tokenParsed: tokenParsed) {
    try {
        const accessToken = getToken();
        if (!accessToken) {
            throw new Error('Access token is missing. User is not authenticated.');
        }

        const userData: UserRegistrationData = {
            userId: tokenParsed.sub,
            username: tokenParsed.preferred_username || 'unknown',
            email: tokenParsed.email || 'unknown@example.com',
            firstName: tokenParsed.given_name || 'Unknown',
            lastName: tokenParsed.family_name || 'Unknown',
        };

        // Add a flag or state to track user registration status
        const userExists = await checkIfUserExists(userData.userId, accessToken)
            .catch(error => {
                // Handle network errors or unexpected issues
                console.error('Error checking user existence:', error);
                return false; // Assume user needs registration
            });

        if (!userExists) {
            const response = await axios.post(`${BACKEND_CORE_URL}/user/signup`, userData, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                },
            });

            // Store registration status in local storage or state management
            localStorage.setItem(`user_${userData.userId}_registered`, 'true');

            console.log('User registration successful:', response.data);
            return response.data;
        }

        return null;
    } catch (error) {
        console.error('Failed to register user with backend:', error);
        throw error;
    }
}

/*
// Function to check if the user is already registered locally
export function isUserRegisteredLocally(userId: string): boolean {
    return localStorage.getItem(`user_${userId}_registered`) === 'true';
}
*/
