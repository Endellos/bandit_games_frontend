import "./styles/global.scss";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter, Outlet, Route, Routes} from "react-router-dom";
import {Navbar} from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import StatisticsPage from "./pages/StatisticsPage.tsx";
import {Chatbot} from "./components/ChatBot.tsx";
import GameDetail from "./components/GameDetail.tsx";
import {RouteGuard} from "./components/RouteGuard.tsx";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import ProfilePage from "./pages/ProfilePage.tsx";
import HomePage from "./pages/HomePage.tsx";
import StorePage from "./pages/StorePage.tsx";
import AnalyticsPage from "./pages/AnalyticsPage.tsx";
import PredictionsPage from "./pages/PredictionsPage.tsx";
import AddGamePage from "./pages/AddGamePage.tsx";


const queryClient = new QueryClient();

function Layout() {
    return (
        <div style={{display: "flex", flexDirection: "column", minHeight: "100vh"}}>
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
            <SecurityContextProvider> {/* Wrap the whole app */}
                <BrowserRouter>

                    <Routes>
                        <Route path="/" element={<Layout/>}>
                            <Route index element={<HomePage/>}/>
                            <Route
                                path="/store"
                                element={<RouteGuard
                                    allowedRoles={["normal-player", "admin"]}><StorePage/></RouteGuard>}
                            />
                            <Route
                                path="/store/:name"
                                element={<RouteGuard allowedRoles={["normal-player"]}><GameDetail/></RouteGuard>}
                            />
                            <Route
                                path="/statistics"
                                element={<RouteGuard allowedRoles={["admin"]}><StatisticsPage/></RouteGuard>}
                            />
                            <Route
                                path="/analytics"
                                element={<RouteGuard allowedRoles={["admin"]}><AnalyticsPage/></RouteGuard>}
                            />

                            <Route
                                path="/predictions"
                                element={<RouteGuard allowedRoles={["admin"]}><PredictionsPage/></RouteGuard>}
                            />
                            <Route
                                path="/add-game"
                                element={<RouteGuard allowedRoles={["normal-player"]}><AddGamePage/></RouteGuard>}
                            />
                            <Route
                                path="/profile"
                                element={<RouteGuard allowedRoles={["normal-player"]}><ProfilePage/></RouteGuard>}
                            />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    );
}

export default App;
