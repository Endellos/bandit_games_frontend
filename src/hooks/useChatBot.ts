import { useState } from "react";
import axios from "axios";

const useChatBot = (apiUrl: string) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const sendMessage = async (userInput: string) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await axios.post(apiUrl, { message: userInput });
            return response.data.message;
        } catch (err) {
            setError("Failed to connect to the chatbot. Please try again.");
            console.error("Error sending message to chatbot:", err);
            return null;
        } finally {
            setIsLoading(false);
        }
    };

    return { isLoading, error, sendMessage };
};

export default useChatBot;