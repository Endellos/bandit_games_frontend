import {createContext} from 'react'

export interface ISecurityContext {
    isAuthenticated: () => boolean;
    loggedInUser: {
        name: string;
        sellerId: string;
        roles: string[];
    } | undefined;
    login: () => void;
    logout: () => void;
}

// Initialize the context with default values
export default createContext<ISecurityContext>({
    isAuthenticated: () => false,
    loggedInUser: undefined,
    login: () => {
    },
    logout: () => {
    },
});
