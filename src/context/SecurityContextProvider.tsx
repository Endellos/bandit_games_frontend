import {ReactNode, useEffect, useState} from 'react';
import SecurityContext from './SecurityContext';
import Keycloak from 'keycloak-js';
import {addAccessTokenToAuthHeader, storeToken} from '../services/auth';
import {registerUserWithBackend} from "./SendUserInfo.ts";


interface IWithChildren {
    children: ReactNode; // this represent a react component or an html element.
}

// in the following lines I have added the keycloak configuration for connecting to the authentication server and later extracting the user information from the token and use this information to persisit a new user to the database in the backend application

// const keycloakConfig = {
//     url: 'VITE_KC_URL',
//     realm: 'VITE_KC_REALM',
//     clientId: 'VITE_KC_CLIENT_ID',
// };



// please dont change the following setting developers!
const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
};




// initialization of the KC
const keycloak: Keycloak = new Keycloak(keycloakConfig);


export default function SecurityContextProvider({children}: IWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<{ name: string; userId: string; roles: string[] } | undefined>(
        undefined
    );

    console.log("Logged In User:", loggedInUser);


    useEffect(() => {
        const initializeKeycloak = async () => {
            try {
                const authenticated = await keycloak.init({onLoad: 'check-sso'});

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
                console.error('Keycloak initialization failed', error);
            }
        };

        initializeKeycloak();
    }, []);


    const logout = (callback?: () => void) => {
        keycloak.logout().then(() => {
            setLoggedInUser(undefined);
            if (callback) {
                localStorage.removeItem("alreadyRedirected");
                localStorage.removeItem("authToken");
                callback();
            }
        }).catch((error) => console.error("Keycloak logout failed", error));
    };

    const login = async () => {
        try {
            localStorage.clear();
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
