import { useMutation } from "@tanstack/react-query";
import { sendMessagePostInChatbot } from "../services/sendMessagePostInChatbot.ts";

export const useChatBot = () => {
    const mutation = useMutation({
        mutationFn: (message: string) => sendMessagePostInChatbot(message),
        onSuccess: (data) => {
            console.log("Message sent successfully:", data);
        },
        onError: (error: Error) => {
            console.error("Failed to send message to chatbot:", error);
        },
    });

    // Explicitly check mutation's status for loading and error states
    const isLoading = mutation.status === "pending"
    const isError = mutation.status === "error";

    return {
        sendMessage: mutation.mutateAsync, // Expose the async mutation function
        isLoading,
        isError,
    };
};
