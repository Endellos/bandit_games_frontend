import {createContext} from "react";
import Game from "../model/Game";

interface CartContextProps {
    cart: Game[];
    addToCart: (game: Game) => void;
    removeFromCart: (gameId: string) => void;
}

export const CartContext = createContext<CartContextProps | undefined>(undefined);


