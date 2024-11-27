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
    const [loggedInUser, setLoggedInUser] = useState<{ name: string; userId: string; roles: string[] } | undefined>(
        undefined
    );

    console.log("Logged In User:", loggedInUser);


    useEffect(() => {
        keycloak.init({onLoad: 'check-sso'}).then((authenticated) => {
            if (authenticated) {
                const token = keycloak.token!;
                storeToken(token);
                addAccessTokenToAuthHeader(token);

                const name = keycloak.tokenParsed?.given_name as string;
                const userId = keycloak.tokenParsed?.sub as string;
                const roles = keycloak.tokenParsed?.realm_access?.roles || [];

                setLoggedInUser({name, userId, roles});

                // Handle token refresh
                keycloak.onTokenExpired = () => {
                    keycloak.updateToken(30)
                        .then((refreshed) => {
                            if (refreshed) {
                                const refreshedToken = keycloak.token!;
                                storeToken(refreshedToken);
                                addAccessTokenToAuthHeader(refreshedToken);
                            } else {
                                console.warn('Token not refreshed, user needs to re-login');
                                keycloak.login().catch(error => console.error("Keycloak re-login failed", error));
                            }
                        })
                        .catch(() => {
                            console.error('Failed to refresh token');
                            keycloak.login().catch(error => console.error("Keycloak re-login failed", error));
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
        }).catch(error => console.error("Keycloak logout failed", error));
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
