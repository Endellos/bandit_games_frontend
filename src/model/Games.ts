import {Game} from "./Game.ts";

const games: Game[] = [
    {
        id: 1,
        name: "Super Mario Bros",
        image: "src/assets/logo-mario.png",
        attributes: ["Platformer", "1-2 Players", "30-60 min"],
        price: "$59.99",
    },
    {
        id: 2,
        name: "Sonic the Hedgehog",
        image: "src/assets/logo-sonic.png",
        attributes: ["Platformer", "1 Player", "30 min"],
        price: "$49.99",
    },
    {
        id: 3,
        name: "Pac-Man",
        image: "src/assets/logo-pacman.png",
        attributes: ["Arcade", "1 Player", "Endless"],
        price: "$39.99",
    },
    {
        id: 4,
        name: "Tetris",
        image: "src/assets/logo-tetris.png",
        attributes: ["Puzzle", "1 Player", "Endless"],
        price: "$19.99",
    },
    {
        id: 5,
        name: "The Legend of Zelda",
        image: "src/assets/logo-zelda.png",
        attributes: ["Adventure", "1 Player", "40-80 hours"],
        price: "$49.99",
    },
    {
        id: 6,
        name: "Street Fighter II",
        image: "src/assets/logo-streetfighter.png",
        attributes: ["Fighting", "2 Players", "30 min"],
        price: "$39.99",
    },
    {
        id: 7,
        name: "Donkey Kong",
        image: "src/assets/logo-donkey.png",
        attributes: ["Arcade", "1-2 Players", "Endless"],
        price: "$29.99",
    },
    {
        id: 8,
        name: "Pong",
        image: "src/assets/logo-tennis.webp",
        attributes: ["Arcade", "2 Players", "Endless"],
        price: "$19.99",
    },
];

export default games;
