
import { NavigateFunction } from "react-router-dom";

export const navigateToStore = (navigate: NavigateFunction) => {
    navigate("/store");
};

export const navigateToAnalytics = (navigate: NavigateFunction) => {
    navigate("/analytics");
};

export const navigateToSignIn = (navigate: NavigateFunction) => {
    navigate("/signin");
};

export const navigateToSignUp = (navigate: NavigateFunction) => {
    navigate("/signup");
};

export const navigateToHome = (navigate: NavigateFunction) => {
    navigate("/");
}
