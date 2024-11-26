import {ReactNode, useEffect, useState} from 'react';
import SecurityContext from './SecurityContext';
import Keycloak from 'keycloak-js';
import {addAccessTokenToAuthHeader, storeToken} from '../services/auth';

interface IWithChildren {
    children: ReactNode;
}

const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
};

const keycloak: Keycloak = new Keycloak(keycloakConfig);

export default function SecurityContextProvider({children}: IWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<{ name: string; sellerId: string; roles: string[] } | undefined>(
        undefined
    );

    useEffect(() => {
        let isInitialized = false;

        if (!isInitialized) {
            keycloak.init({onLoad: 'login-required'}).then((authenticated) => {
                if (authenticated) {
                    const token = keycloak.token!;
                    storeToken(token);  // Store token in localStorage
                    addAccessTokenToAuthHeader(token);  // Attach token to axios requests

                    const name = keycloak.tokenParsed?.given_name as string;
                    const sellerId = keycloak.tokenParsed?.sub as string;  // Use 'sub' as the sellerId

                    const roles = keycloak.tokenParsed?.realm_access?.roles || [];
                    setLoggedInUser({name, sellerId, roles});

                    // Handle token refresh
                    keycloak.onTokenExpired = () => {
                        keycloak.updateToken(30).then((refreshed) => {
                            if (refreshed) {
                                const refreshedToken = keycloak.token!;
                                storeToken(refreshedToken);  // Store new token
                                addAccessTokenToAuthHeader(refreshedToken);  // Attach new token
                            } else {
                                console.warn('Token not refreshed, user needs to re-login');
                                keycloak.login();
                            }
                        }).catch(() => {
                            console.error('Failed to refresh token');
                            keycloak.login();  // Optionally redirect to login
                        });
                    };
                } else {
                    keycloak.login();
                }
            }).catch((error) => {
                console.error('Keycloak initialization failed', error);
            });

            isInitialized = true;
        }
    }, []);

    return (
        <SecurityContext.Provider value={{
            isAuthenticated: () => !!loggedInUser,
            loggedInUser,
            login: () => keycloak.login(),
            logout: () => keycloak.logout()
        }}>
            {children}
        </SecurityContext.Provider>
    );
}
