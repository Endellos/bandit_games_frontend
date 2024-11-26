import React, {useEffect, useState} from "react";
import "./styles/global.scss";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter, Outlet, Route, Routes} from "react-router-dom";
import {Navbar} from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import {Store} from "./pages/Store";
import {Analytics} from "./pages/Analytics";
import {SignUp} from "./pages/SignUp";
import {Home} from "./pages/Home";
import {SignIn} from "./pages/SignIn";
import {Chatbot} from "./components/ChatBot.tsx";
import GameDetail from "./pages/GameDetail";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    SelectChangeEvent,
    TextField,
    Typography
} from "@mui/material";
import {countries} from "./model/Countries.ts"; // Import countries list

const queryClient = new QueryClient();

function Layout() {
    return (
        <div className="main">
            <Navbar/>
            <div className="container">
                <Outlet/>
            </div>
            <Chatbot/>
            <Footer/>
        </div>
    );
}

function App() {
    const [isProfileComplete, setIsProfileComplete] = useState<boolean>(false);
    const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        birthday: "",
        gender: "",
        location: "",
    });

    // Check local storage to see if profile is complete
    useEffect(() => {
        const profileStatus = localStorage.getItem("isProfileComplete");
        if (profileStatus === "true") {
            setIsProfileComplete(true);
        } else {
            setIsFormOpen(true); // Show the form on first login
        }
    }, []);

    // Handle form field changes
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent<string>
    ) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name as string]: value,
        }));
    };
    // Submit form data
    const handleFormSubmit = () => {
        const {birthday, gender, location} = formData;

        if (!birthday || !gender || !location) {
            alert("Please fill all the fields.");
            return;
        }

        // Simulate saving data (e.g., to a backend or local storage)
        localStorage.setItem("isProfileComplete", "true"); // Save profile completion status
        setIsProfileComplete(true); // Update state
        setIsFormOpen(false); // Close the form
        alert("Profile completed successfully!");
    };

    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                {/* Profile Completion Dialog */}
                <Dialog open={isFormOpen && !isProfileComplete} maxWidth="sm" fullWidth>
                    <DialogTitle>Complete Your Profile</DialogTitle>
                    <DialogContent>
                        <Typography variant="body2" style={{marginBottom: "20px"}}>
                            Please complete the form below to proceed. Your data will remain private and secure.
                        </Typography>

                        {/* Birthday Field */}
                        <TextField
                            type="date"
                            label="Birthday"
                            name="birthday"
                            onChange={handleChange}
                            value={formData.birthday}
                            fullWidth
                            InputLabelProps={{shrink: true}}
                            style={{marginBottom: "20px"}}
                        />

                        {/* Gender Dropdown */}
                        <FormControl fullWidth style={{marginBottom: "20px"}}>
                            <InputLabel>Gender</InputLabel>
                            <Select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                            >
                                <MenuItem value="Male">Male</MenuItem>
                                <MenuItem value="Female">Female</MenuItem>
                                <MenuItem value="Prefer Not to Say">
                                    Prefer Not to Say
                                </MenuItem>
                            </Select>
                        </FormControl>

                        {/* Location Dropdown */}
                        <FormControl fullWidth>
                            <InputLabel>Location</InputLabel>
                            <Select
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                            >
                                {countries.map((country, index) => (
                                    <MenuItem key={index} value={country}>
                                        {country}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </DialogContent>
                    <DialogActions>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={handleFormSubmit}
                            fullWidth
                        >
                            Submit and Continue
                        </Button>
                    </DialogActions>
                </Dialog>

                <Routes>
                    <Route path="/" element={<Layout/>}>
                        <Route index element={<Home/>}/>
                        <Route path="signin" element={<SignIn/>}/>
                        <Route path="signup" element={<SignUp/>}/>
                        <Route path="store" element={<Store/>}/>
                        <Route path={"store/:id"} element={<GameDetail/>}/>
                        <Route path="analytics" element={<Analytics/>}/>
                    </Route>
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    );
}

export default App;
