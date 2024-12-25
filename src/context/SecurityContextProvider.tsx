import {ReactNode, useEffect, useState} from 'react';
import SecurityContext from './SecurityContext';
import Keycloak from 'keycloak-js';
import axios from "axios";
import {registerUserWithBackend} from "./SendUserInfo.ts";
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader, storeToken} from "../services/auth.ts";


interface IWithChildren {
    children: ReactNode; // this represent a react component or an html element.
}

// in the following lines I have added the keycloak configuration for connecting to the authentication server and later extracting the user information from the token and use this information to persisit a new user to the database in the backend application
// please dont change the following setting developers!
const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
};

// initialization of the KC
const keycloak: Keycloak = new Keycloak(keycloakConfig);

// Create axios interceptor to add token
axios.interceptors.request.use(async (config) => {
    if (keycloak.token) {
        config.headers.Authorization = `Bearer ${keycloak.token}`;
    }
    return config;
});


export default function SecurityContextProvider({children}: IWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<{ name: string; userId: string; roles: string[] } | undefined>(
        undefined
    );

    useEffect(() => {
        const initializeKeycloak = async () => {
            try {
                const authenticated = await keycloak.init({
                    onLoad: 'check-sso',
                });

                if (authenticated) {
                    const token = keycloak.token!;
                    storeToken(token);
                    addAccessTokenToAuthHeader(token);


                    const tokenParsed = keycloak.tokenParsed;
                    console.log('Parsed JWT Token:', tokenParsed);

                    const name = tokenParsed?.given_name as string;
                    const userId = tokenParsed?.sub as string;
                    const roles = tokenParsed?.realm_access?.roles || [];

                    setLoggedInUser({name, userId, roles});

                    console.log('Registering user if necessary...');
                    await registerUserWithBackend(tokenParsed);
                }

            } catch (error) {
                console.error('Keycloak initialization failed:', error);
            }
        };

        initializeKeycloak();

        const refreshInterval = setInterval(() => {
            keycloak.updateToken(70).catch(() => console.log('Failed to refresh token'));
        }, 60000);

        return () => clearInterval(refreshInterval);
    }, []);


    const logout = async (callback?: () => void) => {
        try {
            await keycloak.logout();
            setLoggedInUser(undefined);
            removeAccessTokenFromAuthHeader();
            if (callback) callback();
        } catch (error) {
            console.error("Keycloak logout failed", error);
        }
    };

    const login = async () => {
        try {
            await keycloak.login();
        } catch (error) {
            console.error("Keycloak login failed", error);
        }
    };


    const register = async () => {
        try {
            await keycloak.register();
        } catch (error) {
            console.error("Keycloak registration failed", error);
        }
    };

    const getUserId = () => loggedInUser?.userId;

    return (
        <SecurityContext.Provider value={{
            isAuthenticated: () => !!loggedInUser,
            loggedInUser,
            login,
            logout,
            register,
            getUserId,
            keycloak
        }}>
            {children}
        </SecurityContext.Provider>
    );
}
