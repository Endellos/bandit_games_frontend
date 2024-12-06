import axios from "axios";

const BASE_URL = `http://localhost:8090/api/truck/`;

export async function sendPlayerToLobby(playerId: string, gameId: string) {
    const SEND_PLAYER_TO_LOBBY_URL = `${BASE_URL}lobby/queue`;

    const payload = {
        playerId,
        gameId,
    };

    const { data } = await axios.post<boolean>(SEND_PLAYER_TO_LOBBY_URL, payload, {
        headers: {
            'Content-Type': 'application/json',
        },
    });

    return data;
}
