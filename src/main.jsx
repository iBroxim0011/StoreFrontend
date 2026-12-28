import { Toast } from "@heroui/react";
import { createRoot } from "react-dom/client";
import { GoogleOAuthProvider } from "@react-oauth/google";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <GoogleOAuthProvider clientId="221183775329-630nuoqlqd7dpl50s8fbarpd5k0fq124.apps.googleusercontent.com">
        <App />
        <Toast.Provider placement="top end" />
    </GoogleOAuthProvider>
);