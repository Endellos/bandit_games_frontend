import {useState} from "react";
import {
    Box,
    CircularProgress,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Paper,
    TextField,
    Typography
} from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import SendIcon from "@mui/icons-material/Send";
import CloseIcon from "@mui/icons-material/Close";
import useChatBot from "../hooks/useChatBot.ts";

export const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<string[]>([]);
    const [input, setInput] = useState("");


    const {isLoading, error, sendMessage} = useChatBot("https://your-chatbot-api.com/api/v1/chat");

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    const handleSendMessage = async () => {
        if (input.trim()) {

            setMessages((prevMessages) => [...prevMessages, `You: ${input}`]);


            const response = await sendMessage(input);


            setInput("");


            if (response) {
                setMessages((prevMessages) => [...prevMessages, `Bot: ${response}`]);
            }
        }
    };

    return (
        <>

            <IconButton
                onClick={toggleChat}
                className="chatbot-button"
                style={{
                    position: "fixed",
                    bottom: "50px",
                    right: "50px",
                    backgroundColor: "#aacc00",
                    color: "#01161e",
                    zIndex: 1000,
                }}
            >
                <ChatIcon/>
            </IconButton>


            <Drawer
                anchor="right"
                open={isOpen}
                onClose={toggleChat}
                PaperProps={{
                    style: {width: "300px"},
                }}
            >
                <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    p={2}
                    bgcolor="#aacc00"
                    color="white"
                >
                    <Typography variant="h6">Chatbot</Typography>
                    <IconButton onClick={toggleChat} style={{color: "#fff"}}>
                        <CloseIcon/>
                    </IconButton>
                </Box>


                <Box p={2} flexGrow={1} overflow="auto">
                    <List>
                        {messages.map((message, index) => (
                            <ListItem key={index}>
                                <Paper
                                    style={{
                                        padding: "10px",
                                        backgroundColor: index % 2 === 0 ? "#e0e0e0" : "#cfe8fc",
                                    }}
                                >
                                    <ListItemText primary={message}/>
                                </Paper>
                            </ListItem>
                        ))}
                    </List>
                    {isLoading && (
                        <Box display="flex" justifyContent="center" p={1}>
                            <CircularProgress size={24}/>
                        </Box>
                    )}
                    {error && (
                        <Typography color="error" variant="body2" align="center">
                            {error}
                        </Typography>
                    )}
                </Box>


                <Box p={2} display="flex" alignItems="center">
                    <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Type a message"
                        fullWidth
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={isLoading}
                    />
                    <IconButton onClick={handleSendMessage} color="primary" disabled={isLoading}>
                        <SendIcon/>
                    </IconButton>
                </Box>
            </Drawer>
        </>
    );
};