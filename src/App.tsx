import React, {useContext, useEffect, useState} from "react";
import "./styles/global.scss";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter, Outlet, Route, Routes} from "react-router-dom";
import {Navbar} from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import {Store} from "./pages/Store";
import StatisticsPage from "./pages/StatisticsPage.tsx";
import {SignUp} from "./pages/SignUp";
import {Home} from "./pages/Home";
import {SignIn} from "./pages/SignIn";
import {Chatbot} from "./components/ChatBot.tsx";
import GameDetail from "./pages/GameDetail";
import AnalyticsPage from "./pages/AnalyticsPage.tsx"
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
import {countries} from "./model/Countries.ts";
import {RouteGuard} from "./components/RouteGuard.tsx";
import SecurityContext from "./context/SecurityContext.ts"; // Import SecurityContext
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";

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
    const {loggedInUser} = useContext(SecurityContext); // Use SecurityContext to access the loggedInUser
    const [isProfileComplete, setIsProfileComplete] = useState<boolean>(false);
    const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        birthday: "",
        gender: "",
        location: "",
    });

    useEffect(() => {
        if (loggedInUser) {
            const profileStatus = localStorage.getItem("isProfileComplete");
            if (profileStatus !== "true") {
                setIsFormOpen(true);
            } else {
                setIsProfileComplete(true);
            }
        }
    }, [loggedInUser]);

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
        const {firstName, lastName, birthday, gender, location} = formData;

        if (!firstName || !lastName || !birthday || !gender || !location) {
            alert("Please fill all the fields.");
            return;
        }

        localStorage.setItem("isProfileComplete", "true");
        setIsProfileComplete(true);
        setIsFormOpen(false);
        alert("Profile completed successfully!");
    };

    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider> {/* Wrap the whole app */}
                <BrowserRouter>
                    {/* Profile Completion Dialog */}
                    <Dialog open={isFormOpen && !isProfileComplete} maxWidth="sm" fullWidth>
                        <DialogTitle>Complete Your Profile</DialogTitle>
                        <DialogContent>
                            <Typography variant="body2" style={{marginBottom: "20px"}}>
                                Please complete the form below to proceed. Your data will remain private and secure.
                            </Typography>

                            {/* Form Fields */}
                            <TextField
                                type="text"
                                label="First Name"
                                name="firstName"
                                onChange={handleChange}
                                value={formData.firstName}
                                fullWidth
                                style={{marginBottom: "20px"}}
                            />
                            <TextField
                                type="text"
                                label="Last Name"
                                name="lastName"
                                onChange={handleChange}
                                value={formData.lastName}
                                fullWidth
                                style={{marginBottom: "20px"}}
                            />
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
                            <FormControl fullWidth style={{marginBottom: "20px"}}>
                                <InputLabel>Gender</InputLabel>
                                <Select name="gender" value={formData.gender} onChange={handleChange}>
                                    <MenuItem value="Male">Male</MenuItem>
                                    <MenuItem value="Female">Female</MenuItem>
                                    <MenuItem value="Prefer Not to Say">Prefer Not to Say</MenuItem>
                                </Select>
                            </FormControl>
                            <FormControl fullWidth>
                                <InputLabel>Location</InputLabel>
                                <Select name="location" value={formData.location} onChange={handleChange}>
                                    {countries.map((country, index) => (
                                        <MenuItem key={index} value={country}>
                                            {country}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </DialogContent>
                        <DialogActions>
                            <Button variant="contained" color="primary" onClick={handleFormSubmit} fullWidth>
                                Submit and Continue
                            </Button>
                        </DialogActions>
                    </Dialog>

                    <Routes>
                        <Route path="/" element={<Layout/>}>
                            <Route index element={<Home/>}/>
                            <Route path="/signin" element={<SignIn/>}/>
                            <Route path="/signup" element={<SignUp/>}/>
                            <Route
                                path="/store"
                                element={<RouteGuard allowedRoles={["normal-player"]}><Store/></RouteGuard>}
                                // element={<Store/>}

                            />
                            <Route
                                path="/store/:id"
                                element={<RouteGuard allowedRoles={["normal-player"]}><GameDetail/></RouteGuard>}
                            />
                            <Route
                                path="/statistics"
                                element={<RouteGuard allowedRoles={["admin"]}><StatisticsPage/></RouteGuard>}
                            />

                            <Route
                                path="/analytics"
                                element={<RouteGuard allowedRoles={["admin", "normal-player"]}><AnalyticsPage/></RouteGuard>}
                            />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    );
}

export default App;
