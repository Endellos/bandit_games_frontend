import axios from 'axios';
import { getToken } from '../services/auth.ts';

interface UserRegistrationData {
    userId: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
}

// this function is made to extract user info and register in the backend
export async function registerUserWithBackend(tokenParsed: any) {
    try {
        // here extracting the user information from the parsed token
        const userData: UserRegistrationData = {
            userId: tokenParsed.sub,
            username: tokenParsed.preferred_username || 'unknown',
            email: tokenParsed.email || 'unknown@example.com',
            firstName: tokenParsed.given_name || 'Unknown',
            lastName: tokenParsed.family_name || 'Unknown',
        };

        const accessToken = getToken();
        if (!accessToken) {
            throw new Error('Access token is missing. User is not authenticated.');
        }


        const response = await axios.post('http://localhost:8090/api/user/signup', userData, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`,
            },
        });

        console.log('User registration successful:', response.data);
        return response.data;
    } catch (error) {
        console.error('Failed to register user with backend:', error);
        throw error;
    }
}