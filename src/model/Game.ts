/*

export interface Game {
    id: number;
    name: string;
    image: string;
    attributes: string[];
    price: string;
}
*/


export interface Game {
    id: number;
    name: string;
    description: string;
    genre: string;
    price: string;
    releaseDate: string;
    rating: number;
    ageLimit: number;
}
