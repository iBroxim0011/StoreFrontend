import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input, toast, Spinner } from "@heroui/react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "./useAuth"
import { ImOffice } from "react-icons/im";

import { GoogleLogin } from "@react-oauth/google";

function ErrorMessage({ show, children }) {
    return (
        <div
            className={`grid transition-all duration-300 ease-out ${show ? "grid-rows-[1fr] opacity-100 mt-1.5" : "grid-rows-[0fr] opacity-0 mt-0"}`}>
            <div className="overflow-hidden">
                <p className={`ml-2 text-xs text-red-500 transition-transform duration-300 ease-out ${show ? "translate-y-0" : "-translate-y-1.5"}`}>{children}</p>
            </div>
        </div>
    );
}

function Login() {
    const { login, googleLogin } = useAuth()
    const [loading, setLoading] = useState(false)
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    const [seeLoginPassword, setSeeLoginPassword] = useState(false);
    const [loginErrors, setLoginErrors] = useState({
        email: false,
        password: false,
    });
    const navigate = useNavigate()

    async function handleLoginSubmit(e) {
        e.preventDefault();
        const nextErrors = {
            email: !loginEmail.trim() || !loginEmail.includes("@"),
            password: loginPassword.trim() === "",
        };
        setLoginErrors(nextErrors);
        setLoading(true)
        try {
            await login(loginEmail, loginPassword)
            navigate("/")
        } catch (error) {
            const status = error.response.status;
            const detail = error.response?.data?.detail;
            if (!error.response) { toast.danger("Server disconnected") }
            else if (status === 422) { toast.danger("Malumotlar notogri kiritilgan") }
            else if (status === 403) { toast.warning("Google orqali login qiling") }
            else if (status === 422) { toast.warning("Input orqali login qiling") }
            else toast.danger(danger || "Xatolik yuz berdi")
        } finally {
            setLoading(false)
        }
    };

    async function handleGoogle(response) {
        try {
            await googleLogin(response.credential)
            navigate("/")
        } catch (errror) {
            console.log(errror);
            toast.danger("Google orqali kirish xato")
        }
    }

    return (
        <div className="w-full">
            <form onSubmit={handleLoginSubmit} noValidate className="w-full space-y-4">
                <div>
                    <div
                        className={`w-full h-12 rounded-2xl px-3 flex items-center transition-colors duration-200 ${loginErrors.email ? "bg-red-50 border border-red-400" : "bg-[#eeeeee] border border-transparent focus-within:border-neutral-300"}`}>
                        <Input type="email" aria-label="Email" placeholder="Email" value={loginEmail} onChange={(e) => {
                            setLoginEmail(e.target.value);
                            if (loginErrors.email) {
                                setLoginErrors((prev) => ({ ...prev, email: false }));
                            }
                        }} className="w-full h-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 border-none outline-none ring-0 shadow-none" /></div>
                    <ErrorMessage show={loginErrors.email}>Enter a valid email</ErrorMessage>
                </div>

                <div>
                    <div
                        className={`w-full h-12 rounded-2xl px-3 flex items-center transition-colors duration-200 ${loginErrors.password ? "bg-red-50 border border-red-400" : "bg-[#eeeeee] border border-transparent focus-within:border-neutral-300"}`}>
                        <Input type={seeLoginPassword ? "text" : "password"} aria-label="Password" placeholder="Password" value={loginPassword} onChange={(e) => {
                            setLoginPassword(e.target.value);
                            if (loginErrors.password) {
                                setLoginErrors((prev) => ({ ...prev, password: false }));
                            }
                        }} className="w-full h-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 border-none outline-none ring-0 shadow-none" />
                        <button type="button" onClick={() => setSeeLoginPassword((prev) => !prev)} aria-label={seeLoginPassword ? "Hide password" : "Show password"} className="ml-2 mr-1 text-neutral-500 hover:text-neutral-800 cursor-pointer">
                            {seeLoginPassword ? (<IoMdEyeOff className="w-5 h-5" />) : (<IoMdEye className="w-5 h-5" />)}</button>
                    </div>
                    <ErrorMessage show={loginErrors.password}>Enter password</ErrorMessage>
                </div>

                <button type="submit" className="w-full h-12 rounded-2xl bg-[#111111] text-white text-sm font-medium transition-colors cursor-pointer">{loading ? <Spinner color="current" /> : "Log in "} </button>
                <div className="flex items-center gap-3 pt-1">
                    <div className="h-px flex-1 bg-neutral-200" />
                    <span className="text-xs text-neutral-400 select-none">or continue with</span>
                    <div className="h-px flex-1 bg-neutral-200" />
                </div>
                <div className="flex justify-center">
                    <GoogleLogin
                        text="signin_with"
                        shape="pill"
                        onSuccess={handleGoogle}
                        onError={() => toast.danger("Google orqali kirish xato")}
                    />
                </div>
            </form>
        </div>
    );
}

export default Login;
