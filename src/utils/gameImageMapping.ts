export const GAME_IMAGES: { [key: string]: string } = {
    "BattleShip": "src/assets/logo-battleship.png",
    "Clue1": "src/assets/logo-clue.png",
    "DonkeyKong": "src/assets/logo-donkey.png",
    "Mario": "src/assets/logo-mario.png",
    "Pac-Man": "src/assets/logo-pacman.png",
    "Pong": "src/assets/logo-tennis.webp",
    "Sonic": "src/assets/logo-sonic.png",
    "Street Fighter": "src/assets/logo-streetfighter.png",
    "Tetris": "src/assets/logo-tetris.png",
    "Zelda": "src/assets/logo-zelda.png",


};

export const getGameImage = (gameName: string): string => {
    // Try exact match first
    if (GAME_IMAGES[gameName]) {
        return GAME_IMAGES[gameName];
    }

    // If no exact match, try partial match (case-insensitive)
    const matchedGame = Object.keys(GAME_IMAGES).find(
        key => gameName.toLowerCase().includes(key.toLowerCase())
    );

    return matchedGame ? GAME_IMAGES[matchedGame] : "/src/assets/logo-placeholder.webp";
};