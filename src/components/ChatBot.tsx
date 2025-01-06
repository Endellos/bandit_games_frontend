// import {useState} from "react";
// import {
//     Box,
//     CircularProgress,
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
// import useChatBot from "../hooks/useChatBot.ts";
//
// const Chatbot = () => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [messages, setMessages] = useState<string[]>([]);
//     const [input, setInput] = useState("");
//
//     const {isLoading, error, sendMessage} = useChatBot("https://your-chatbot-api.com/api/v1/chat");
//
//     const toggleChat = () => {
//         setIsOpen(!isOpen);
//     };
//
//     const handleSendMessage = async () => {
//         if (input.trim()) {
//             setMessages((prevMessages) => [...prevMessages, `You: ${input}`]);
//
//             const response = await sendMessage(input);
//
//             setInput("");
//
//             if (response) {
//                 setMessages((prevMessages) => [...prevMessages, `Bot: ${response}`]);
//             }
//         }
//     };
//
//     return (
//         <>
//             {/* Chatbot Toggle Button */}
//             <IconButton
//                 onClick={toggleChat}
//                 style={{
//                     position: "fixed",
//                     bottom: "40px",
//                     right: "30px",
//                     backgroundColor: "#4caf50", // Theme green
//                     color: "white",
//                     zIndex: 1000,
//                     boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
//                     borderRadius: "50%",
//                     width: "50px",
//                     height: "50px",
//                 }}
//             >
//                 <ChatIcon/>
//             </IconButton>
//
//             {/* Chatbot Drawer */}
//             <Drawer
//                 anchor="right"
//                 open={isOpen}
//                 onClose={toggleChat}
//                 PaperProps={{
//                     style: {
//                         width: "300px",
//                         borderRadius: "10px 0 0 10px", // Rounded drawer edges
//                         boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)", // Shadow for drawer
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
//                     <Typography variant="h6" style={{fontWeight: "bold"}}>
//                         Chatbot
//                     </Typography>
//                     <IconButton onClick={toggleChat} style={{color: "white"}}>
//                         <CloseIcon/>
//                     </IconButton>
//                 </Box>
//
//                 {/* Messages */}
//                 <Box p={2} flexGrow={1} overflow="auto">
//                     <List>
//                         {messages.map((message, index) => (
//                             <ListItem key={index} style={{justifyContent: index % 2 === 0 ? "flex-start" : "flex-end"}}>
//                                 <Paper
//                                     style={{
//                                         padding: "10px",
//                                         borderRadius: "15px",
//                                         backgroundColor: index % 2 === 0 ? "#e8f5e9" : "#c8e6c9", // Lighter greens
//                                         maxWidth: "70%",
//                                     }}
//                                 >
//                                     <ListItemText primary={message}/>
//                                 </Paper>
//                             </ListItem>
//                         ))}
//                     </List>
//
//                     {isLoading && (
//                         <Box display="flex" justifyContent="center" p={1}>
//                             <CircularProgress size={24}/>
//                         </Box>
//                     )}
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
//                         disabled={isLoading}
//                         style={{backgroundColor: "white", borderRadius: "5px"}}
//                     />
//                     <IconButton
//                         onClick={handleSendMessage}
//                         style={{
//                             marginLeft: "10px",
//                             backgroundColor: "#4caf50", // Theme green
//                             color: "white",
//                             borderRadius: "50%",
//                         }}
//                         disabled={isLoading}
//                     >
//                         <SendIcon/>
//                     </IconButton>
//                 </Box>
//             </Drawer>
//         </>
//     );
// };
//
// export default Chatbot;



































import { useState } from "react";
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
    Typography,
} from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import SendIcon from "@mui/icons-material/Send";
import CloseIcon from "@mui/icons-material/Close";
import {useChatBot} from "../hooks/useChatBot.ts";

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false); // Chat drawer state
    const [messages, setMessages] = useState<string[]>([]); // Messages state
    const [input, setInput] = useState(""); // Input field state

    const { sendMessage, isLoading, isError } = useChatBot();

    // Toggle chat drawer
    const toggleChat = () => {
        setIsOpen(!isOpen);
    };

    const handleSendMessage = async () => {
        if (input.trim()) {
            setMessages((prevMessages) => [...prevMessages, `You: ${input}`]);

            const lastMessage = input;
            setInput("");
            await sendMessage(lastMessage);
        }
    };

    return (
        <>
            {/* Chatbot Toggle Button */}
            <IconButton
                onClick={toggleChat}
                style={{
                    position: "fixed",
                    bottom: "40px",
                    right: "30px",
                    backgroundColor: "#4caf50", // Theme green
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

            {/* Chatbot Drawer */}
            <Drawer
                anchor="right"
                open={isOpen}
                onClose={toggleChat}
                PaperProps={{
                    style: {
                        width: "300px",
                        borderRadius: "10px 0 0 10px", // Rounded drawer edges
                        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)", // Shadow for drawer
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
                            <ListItem key={index} style={{ justifyContent: index % 2 === 0 ? "flex-start" : "flex-end" }}>
                                <Paper
                                    style={{
                                        padding: "10px",
                                        borderRadius: "15px",
                                        backgroundColor: index % 2 === 0 ? "#e8f5e9" : "#c8e6c9", // Lighter greens
                                        maxWidth: "70%",
                                    }}
                                >
                                    <ListItemText primary={message} />
                                </Paper>
                            </ListItem>
                        ))}
                    </List>

                    {isLoading && (
                        <Box display="flex" justifyContent="center" p={1}>
                            <CircularProgress size={24} />
                        </Box>
                    )}
                    {isError && (
                        <Typography color="error" variant="body2" align="center">
                            A response could not be generated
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
                        disabled={isLoading}
                        style={{ backgroundColor: "white", borderRadius: "5px" }}
                    />
                    <IconButton
                        onClick={handleSendMessage}
                        style={{
                            marginLeft: "10px",
                            backgroundColor: "#4caf50", // Theme green
                            color: "white",
                            borderRadius: "50%",
                        }}
                        disabled={isLoading}
                    >
                        <SendIcon />
                    </IconButton>
                </Box>
            </Drawer>
        </>
    );
};

export default Chatbot;
