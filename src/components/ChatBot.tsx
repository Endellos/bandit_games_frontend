// import { useContext, useState, useEffect } from "react";
// import {
//     Box,
//     Drawer,
//     IconButton,
//     List,
//     ListItem,
//     ListItemText,
//     Paper,
//     TextField,
//     Typography,
// } from "@mui/material";
// import ChatIcon from "@mui/icons-material/Chat";
// import SendIcon from "@mui/icons-material/Send";
// import CloseIcon from "@mui/icons-material/Close";
// import { useChatBot } from "../hooks/useChatBot.ts";
// import SecurityContext from "../context/SecurityContext.ts";
// import { useStompContext } from "../context/StompContext.tsx";
// import useReceiveMessageFromChatbot from "../hooks/useReceiveMessageFromChatbot.ts";
//
// const Chatbot = () => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [messages, setMessages] = useState<string[]>([]);
//     const [input, setInput] = useState("");
//     const { loggedInUser } = useContext(SecurityContext);
//     const { client, isConnected } = useStompContext();
//
//     const { sendMessage, error } = useChatBot(client, isConnected, input, loggedInUser?.userId);
//     const chatbotResponse = useReceiveMessageFromChatbot(client, isConnected, loggedInUser?.userId);
//
//     const toggleChat = () => {
//         setIsOpen(!isOpen);
//     };
//
//     const handleSendMessage = async () => {
//         if (input.trim()) {
//             setMessages((prevMessages) => [...prevMessages, `You: ${input}`]);
//             await sendMessage();
//             setInput("");
//         }
//     };
//
//     useEffect(() => {
//         if (chatbotResponse) {
//             setMessages((prevMessages) => [...prevMessages, `Chatbot: ${chatbotResponse}`]);
//         }
//     }, [chatbotResponse]);
//
//     return (
//         <>
//             <IconButton
//                 onClick={toggleChat}
//                 style={{
//                     position: "fixed",
//                     bottom: "40px",
//                     right: "30px",
//                     backgroundColor: "#4caf50",
//                     color: "white",
//                     zIndex: 1000,
//                     boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
//                     borderRadius: "50%",
//                     width: "50px",
//                     height: "50px",
//                 }}
//             >
//                 <ChatIcon />
//             </IconButton>
//
//             <Drawer
//                 anchor="right"
//                 open={isOpen}
//                 onClose={toggleChat}
//                 PaperProps={{
//                     style: {
//                         width: "600px",
//                         borderRadius: "10px 0 0 10px",
//                         boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
//                         overflow: "hidden",
//                     },
//                 }}
//             >
//                 {/* Header */}
//                 <Box
//                     display="flex"
//                     alignItems="center"
//                     justifyContent="space-between"
//                     p={2}
//                     bgcolor="#4caf50"
//                     color="white"
//                 >
//                     <Typography variant="h6" style={{ fontWeight: "bold" }}>
//                         Chatbot
//                     </Typography>
//                     <IconButton onClick={toggleChat} style={{ color: "white" }}>
//                         <CloseIcon />
//                     </IconButton>
//                 </Box>
//
//                 {/* Messages */}
//                 <Box p={2} flexGrow={1} overflow="auto">
//                     <List>
//                         {messages.map((message, index) => (
//                             <ListItem key={index} style={{ justifyContent: index % 2 === 0 ? "flex-start" : "flex-end" }}>
//                                 <Paper
//                                     style={{
//                                         padding: "10px",
//                                         borderRadius: "15px",
//                                         backgroundColor: index % 2 === 0 ? "#e8f5e9" : "#c8e6c9",
//                                         maxWidth: "70%",
//                                     }}
//                                 >
//                                     <ListItemText primary={message} />
//                                 </Paper>
//                             </ListItem>
//                         ))}
//                     </List>
//
//                     {error && (
//                         <Typography color="error" variant="body2" align="center">
//                             {error}
//                         </Typography>
//                     )}
//                 </Box>
//
//                 {/* Input Field */}
//                 <Box
//                     p={2}
//                     display="flex"
//                     alignItems="center"
//                     borderTop="1px solid #ddd"
//                     bgcolor="#f1f8e9" // Light green
//                 >
//                     <TextField
//                         variant="outlined"
//                         size="small"
//                         placeholder="Type a message"
//                         fullWidth
//                         value={input}
//                         onChange={(e) => setInput(e.target.value)}
//                         style={{ backgroundColor: "white", borderRadius: "5px" }}
//                     />
//                     <IconButton
//                         onClick={handleSendMessage}
//                         style={{
//                             marginLeft: "10px",
//                             backgroundColor: "#4caf50",
//                             color: "white",
//                             borderRadius: "50%",
//                         }}
//                     >
//                         <SendIcon />
//                     </IconButton>
//                 </Box>
//             </Drawer>
//         </>
//     );
// };
//
// export default Chatbot;























import { useContext, useState, useEffect } from "react";
import {
    Box,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Paper,
    TextField,
    Typography,
    CircularProgress,
} from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import SendIcon from "@mui/icons-material/Send";
import CloseIcon from "@mui/icons-material/Close";
import { useChatBot } from "../hooks/useChatBot.ts";
import SecurityContext from "../context/SecurityContext.ts";
import { useStompContext } from "../context/StompContext.tsx";
import useReceiveMessageFromChatbot from "../hooks/useReceiveMessageFromChatbot.ts";

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<string[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const { loggedInUser } = useContext(SecurityContext);
    const { client, isConnected } = useStompContext();

    const { sendMessage, error } = useChatBot(client, isConnected, input, loggedInUser?.userId);
    const chatbotResponse = useReceiveMessageFromChatbot(client, isConnected, loggedInUser?.userId);

    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    const handleSendMessage = async () => {
        if (input.trim()) {
            setMessages((prevMessages) => [...prevMessages, `You: ${input}`]);
            setInput("");
            setLoading(true); // Set loading state to true when message is sent
            await sendMessage();
        }
    };

    useEffect(() => {
        if (chatbotResponse) {
            setMessages((prevMessages) => [...prevMessages, `Chatbot: ${chatbotResponse}`]);
            setLoading(false);
        }
    }, [chatbotResponse]);

    return (
        <>
            <IconButton
                onClick={toggleChat}
                style={{
                    position: "fixed",
                    bottom: "40px",
                    right: "30px",
                    backgroundColor: "#4caf50",
                    color: "white",
                    zIndex: 1000,
                    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
                    borderRadius: "50%",
                    width: "50px",
                    height: "50px",
                }}
            >
                <ChatIcon />
            </IconButton>

            <Drawer
                anchor="right"
                open={isOpen}
                onClose={toggleChat}
                PaperProps={{
                    style: {
                        width: "600px",
                        borderRadius: "10px 0 0 10px",
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
                        overflow: "hidden",
                    },
                }}
            >
                {/* Header */}
                <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    p={2}
                    bgcolor="#4caf50"
                    color="white"
                >
                    <Typography variant="h6" style={{ fontWeight: "bold" }}>
                        Chatbot
                    </Typography>
                    <IconButton onClick={toggleChat} style={{ color: "white" }}>
                        <CloseIcon />
                    </IconButton>
                </Box>

                {/* Messages */}
                <Box p={2} flexGrow={1} overflow="auto">
                    <List>
                        {messages.map((message, index) => (
                            <ListItem
                                key={index}
                                style={{ justifyContent: index % 2 === 0 ? "flex-start" : "flex-end" }}
                            >
                                <Paper
                                    style={{
                                        padding: "10px",
                                        borderRadius: "15px",
                                        backgroundColor: index % 2 === 0 ? "#e8f5e9" : "#c8e6c9",
                                        maxWidth: "70%",
                                    }}
                                >
                                    <ListItemText primary={message} />
                                </Paper>
                            </ListItem>
                        ))}

                        {/* Show loading spinner while waiting for response */}
                        {loading && (
                            <ListItem style={{ justifyContent: "flex-start" }}>
                                <CircularProgress size={24} style={{ color: "#4caf50" }} />
                            </ListItem>
                        )}
                    </List>

                    {error && (
                        <Typography color="error" variant="body2" align="center">
                            {error}
                        </Typography>
                    )}
                </Box>

                {/* Input Field */}
                <Box
                    p={2}
                    display="flex"
                    alignItems="center"
                    borderTop="1px solid #ddd"
                    bgcolor="#f1f8e9" // Light green
                >
                    <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Type a message"
                        fullWidth
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        style={{ backgroundColor: "white", borderRadius: "5px" }}
                    />
                    <IconButton
                        onClick={handleSendMessage}
                        style={{
                            marginLeft: "10px",
                            backgroundColor: "#4caf50",
                            color: "white",
                            borderRadius: "50%",
                        }}
                    >
                        <SendIcon />
                    </IconButton>
                </Box>
            </Drawer>
        </>
    );
};

export default Chatbot;
