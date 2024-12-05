import { ReactNode, useEffect, useState } from 'react';
import SecurityContext from './SecurityContext';
import Keycloak from 'keycloak-js';
import { addAccessTokenToAuthHeader, storeToken } from '../services/auth';
import { registerUserWithBackend } from "./SendUserInfo.ts";


interface IWithChildren {
    children: ReactNode; // this represent a react component or an html element.
}

// in the following lines I have added the keycloak configuration for connecting to the authentication server and later extracting the user information from the token and use this information to persisit a new user to the database in the backend application
const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
};

// initialization of the KC
const keycloak: Keycloak = new Keycloak(keycloakConfig);


export default function SecurityContextProvider({ children }: IWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<{ name: string; userId: string; roles: string[] } | undefined>(
        undefined
    );

    console.log("Logged In User:", loggedInUser);


    useEffect(() => {


        keycloak.init({ onLoad: 'check-sso' }).then((authenticated) => {
            if (authenticated) {
                // if the user is authenticated, retrieve the token from Keycloak now
                const token = keycloak.token!;
                storeToken(token); // store the token in localStorage for future use
                addAccessTokenToAuthHeader(token); // adding the token to the token to the Axios default headers for secure API requests

                // extracting the user information from the token
                const tokenParsed = keycloak.tokenParsed;
                console.log('Parsed JWT Token:', tokenParsed);

                const name = tokenParsed?.given_name as string;
                const userId = tokenParsed?.sub as string;
                const roles = tokenParsed?.realm_access?.roles || [];

                // setting the user information in the component state
                setLoggedInUser({ name, userId, roles });

                // registering the user with the backend using the extracted token information
                registerUserWithBackend(tokenParsed).catch((error) => {
                    console.error('Backend registration failed:', error);
                });

                keycloak.onTokenExpired = () => {
                    keycloak.updateToken(30) // seconds after expiration
                        .then((refreshed) => {
                            if (refreshed) {
                                const refreshedToken = keycloak.token!;
                                storeToken(refreshedToken);
                                addAccessTokenToAuthHeader(refreshedToken);
                                console.log('Refreshed JWT Token:', keycloak.tokenParsed);
                            } else {
                                console.warn('Token not refreshed, user needs to re-login');
                                keycloak.login().catch((error) => console.error("Keycloak re-login failed", error));
                            }
                        })
                        .catch(() => {
                            console.error('Failed to refresh token');
                            keycloak.login().catch((error) => console.error("Keycloak re-login failed", error));
                        });
                };
            }
        }).catch((error) => {
            console.error('Keycloak initialization failed', error);
        });
    }, []);

    const logout = (callback?: () => void) => {
        keycloak.logout().then(() => {
            setLoggedInUser(undefined);
            if (callback) {
                callback();
            }
        }).catch((error) => console.error("Keycloak logout failed", error));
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


    return (
        <SecurityContext.Provider value={{
            isAuthenticated: () => !!loggedInUser,
            loggedInUser,
            login,
            logout,
            register,
        }}>
            {children}
        </SecurityContext.Provider>
    );
}
