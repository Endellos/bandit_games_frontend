import {createContext} from 'react';

export interface ISecurityContext {
    isAuthenticated: () => boolean;
    loggedInUser: {
        name: string;
        userId: string;
        roles: string[];
    } | undefined;
    login: () => Promise<void>;  // Update to handle async
    logout: (callback?: () => void) => void;
    register: () => Promise<void>; // Add the register method
}

// Initialize the context with default values
export default createContext<ISecurityContext>({
    isAuthenticated: () => false,
    loggedInUser: undefined,
    login: async () => {
    },
    logout: () => {
    },
    register: async () => {
    },  // Add the register method to the default context values
});
