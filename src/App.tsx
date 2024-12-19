import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter, Outlet, Route, Routes} from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import Statistics from "./components/statistics/Statistics.tsx";
import Chatbot from "./components/ChatBot.tsx";
import GameDetailPage from "./components/GameDetailPage.tsx";
import RouteGuard from "./components/RouteGuard.tsx";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import {StompContextProvider} from "./context/StompContext.tsx";
import ProfilePage from "./components/ProfilePage.tsx";
import HomePage from "./components/HomePage.tsx";
import StorePage from "./components/StorePage.tsx";
import Analytics from "./components/analytics/Analytics.tsx";
import Predictions from "./components/predictions/Predictions.tsx";
import AddGamePage from "./components/AddGamePage.tsx";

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
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter> {/* Wrap BrowserRouter at the top */}
                <SecurityContextProvider>
                    <StompContextProvider> {/* StompContextProvider now inside BrowserRouter */}
                        <Routes>
                            <Route path="/" element={<Layout/>}>
                                <Route index element={<HomePage/>}/>
                                <Route
                                    path="/store"
                                    element={
                                        <RouteGuard allowedRoles={["normal-player", "admin"]}>
                                            <StorePage/>
                                        </RouteGuard>
                                    }
                                />
                                <Route
                                    path="/store/:name"
                                    element={
                                        <RouteGuard allowedRoles={["normal-player"]}>
                                            <GameDetailPage/>
                                        </RouteGuard>
                                    }
                                />
                                <Route
                                    path="/statistics"
                                    element={
                                        <RouteGuard allowedRoles={["admin"]}>
                                            <Statistics/>
                                        </RouteGuard>
                                    }
                                />
                                <Route
                                    path="/analytics"
                                    element={
                                        <RouteGuard allowedRoles={["admin"]}>
                                            <Analytics/>
                                        </RouteGuard>
                                    }
                                />
                                <Route
                                    path="/predictions"
                                    element={
                                        <RouteGuard allowedRoles={["admin"]}>
                                            <Predictions/>
                                        </RouteGuard>
                                    }
                                />
                                <Route
                                    path="/add-game"
                                    element={
                                        <RouteGuard allowedRoles={["normal-player"]}>
                                            <AddGamePage/>
                                        </RouteGuard>}
                                />

                                <Route
                                    path="/profile"
                                    element={
                                        <RouteGuard allowedRoles={["normal-player"]}>
                                            <ProfilePage/>
                                        </RouteGuard>
                                    }
                                />
                            </Route>
                        </Routes>
                    </StompContextProvider>
                </SecurityContextProvider>
            </BrowserRouter>
        </QueryClientProvider>
    );
}


export default App;
