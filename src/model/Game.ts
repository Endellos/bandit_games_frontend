/*

export interface Game {
    id: number;
    name: string;
    image: string;
    attributes: string[];
    price: string;
}
*/


interface Game {
    userId: string;
    gameName: string;
    description: string;
    genre: string;
    price: number;
    date: string;
    ageLimit: number;
}

export default Game;