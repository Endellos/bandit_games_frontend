import axios from "axios";
import {addAccessTokenToAuthHeader, getToken} from "./auth.ts";


const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL
const KEYCLOAK_URL: string = import.meta.env.VITE_KC_URL

// Setup Axios defaults
const token = getToken() || undefined;  // Convert null to undefined if no token exists
addAccessTokenToAuthHeader(token); // Add the token to the default axios headers if it exists


export async function fetchUserProfile(userId: string) {
    try {
        const accessToken = getToken();
        if (!accessToken) {
            throw new Error('Access token is missing.');
        }

        const response = await axios.get(`${BACKEND_CORE_URL}/user/${userId}`, {
            headers: {Authorization: `Bearer ${accessToken}`},
        });

        return response.data; // Return user profile data
    } catch (error) {
        console.error('Failed to fetch user profile:', error);
        throw error;
    }
}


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
