import axios from "axios";

const BACKEND_CORE_URL: string = import.meta.env.VITE_BACKEND_URL;

export async function sendMessagePostInChatbot(message:string) {
    const DECLINE_FRIEND_INVITATION_URL = `${BACKEND_CORE_URL}/chatbot`;

    const payload = {
        message
    };

    return await axios.post(DECLINE_FRIEND_INVITATION_URL, payload, {
        headers: {
            'Content-Type': 'application/json',
        },
    });
}
