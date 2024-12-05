import axios from 'axios';

// storing the token in the local storage
export function storeToken(token: string) {
    try {
        localStorage.setItem('authToken', token);
        console.log('Token stored successfully.');
    } catch (error) {
        console.error('Failed to store the token:', error);
    }
}

// getting the token from the local storage
export function getToken(): string | null {
    try {
        const token = localStorage.getItem('authToken');
        if (!token) {
            console.warn('No token found in local storage.');
        }
        return token;
    } catch (error) {
        console.error('Failed to retrieve the token:', error);
        return null;
    }
}

// attaching the token to the fetch request
export function addAccessTokenToAuthHeader(token: string | undefined) {
    if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        console.log('Token attached to axios headers.');
    } else {
        removeAccessTokenFromAuthHeader();
        console.warn('No token provided; headers cleared.');
    }
}

// remove the token from the fetch request headers
export function removeAccessTokenFromAuthHeader() {
    try {
        delete axios.defaults.headers.common['Authorization'];
        console.log('Token removed from axios headers.');
    } catch (error) {
        console.error('Failed to remove the token from headers:', error);
    }
}

// checking if the token is still valid based on expiration time
export function isTokenExpired(token: string): boolean {
    try {
        const [, payloadBase64] = token.split('.');
        const payload = JSON.parse(atob(payloadBase64));
        const exp = payload.exp * 1000;
        const now = Date.now();
        return now > exp;
    } catch (error) {
        console.error('Failed to parse the token for expiration check:', error);
        return true;
    }
}


export async function refreshToken(refreshTokenUrl: string): Promise<string | null> {
    try {
        const token = getToken();
        if (!token || isTokenExpired(token)) {
            console.warn('Token is expired or not available; attempting to refresh.');
            const response = await axios.post(refreshTokenUrl, { token });
            const newToken = response.data.token;
            storeToken(newToken);
            addAccessTokenToAuthHeader(newToken);
            return newToken;
        }
        console.log('Token is still valid; no refresh needed.');
        return token;
    } catch (error) {
        console.error('Failed to refresh the token:', error);
        return null;
    }
}
