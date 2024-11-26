import axios from 'axios';

// Store the token in local storage after login
export function storeToken(token: string) {
    localStorage.setItem('authToken', token);
}

// Get token from local storage
export function getToken(): string | null {
    return localStorage.getItem('authToken');
}

// Attach the token to axios requests
export function addAccessTokenToAuthHeader(token: string | undefined) {
    if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        removeAccessTokenFromAuthHeader();
    }
}

// Remove the token from axios headers
export function removeAccessTokenFromAuthHeader() {
    delete axios.defaults.headers.common['Authorization'];
}
