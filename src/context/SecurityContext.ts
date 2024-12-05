import { createContext } from 'react';

export interface ISecurityContext {
    isAuthenticated: () => boolean;
    loggedInUser: {
        name: string;
        userId: string;
        roles: string[];
    } | undefined;
    login: () => Promise<void>;
    logout: (callback?: () => void) => void;
    register: () => Promise<void>;
}

export default createContext<ISecurityContext>({
    isAuthenticated: () => false,
    loggedInUser: undefined,
    login: async () => { },
    logout: () => { },
    register: async () => { },
});
