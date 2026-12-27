import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input, toast, Toast } from "@heroui/react";
import { FcGoogle } from "react-icons/fc";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

import { useAuth } from "./useAuth"
import { useNavigate } from "react-router-dom";

function ErrorMessage({ show, children }) {
    return (
        <div className={`grid transition-all duration-300 ease-out ${show ? "grid-rows-[1fr] opacity-100 mt-1.5" : "grid-rows-[0fr] opacity-0 mt-0"}`}>
            <div className="overflow-hidden">
                <p className={`ml-2 text-xs text-red-500 transition-transform duration-300 ease-out ${show ? "translate-y-0" : "-translate-y-1.5"}`}>{children}</p>
            </div>
        </div>
    );
}

function Signup() {
    const { signup, login } = useAuth()
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [seePassword, setSeePassword] = useState(false);
    const PasswordIcon = seePassword ? IoMdEyeOff : IoMdEye;
    navigate = useNavigate()

    const [errors, setErrors] = useState({
        name: false,
        email: false,
        password: false,
    });

    async function handleSubmit(e) {
        e.preventDefault();
        const nextErrors = {
            name: name.trim() === "",
            email: !email.trim() || !email.includes("@"),
            password: password.trim().length < 6,
        };
        setErrors(nextErrors);
        try {
            await signup(name, email, password)
            await login(email, password)
            navigate("/")
        } catch (error) {
            console.log(error);
            toast.danger("Error")
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} noValidate className="w-full space-y-4">
                <div>
                    <div
                        className={`w-full h-12 rounded-2xl px-1 flex items-center transition-colors duration-200 ${errors.name ? "bg-red-50 border border-red-400" : "bg-[#eeeeee] border border-transparent focus-within:border-neutral-400"}`}>
                        <Input type="text" aria-label="Name" placeholder="Name" value={name} onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) {
                                setErrors((prev) => ({ ...prev, name: false }));
                            }
                        }} className="w-full h-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 border-none outline-none ring-0 shadow-none" />
                    </div>
                    <ErrorMessage show={errors.name}>Enter your name</ErrorMessage>
                </div>

                <div>
                    <div className={`w-full h-12 rounded-2xl px-1 flex items-center transition-colors duration-200 ${errors.email ? "bg-red-50 border border-red-400" : "bg-[#eeeeee] border border-transparent focus-within:border-neutral-400"}`}>
                        <Input type="email" aria-label="Email" placeholder="Email" value={email} onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) {
                                setErrors((prev) => ({ ...prev, email: false }));
                            }
                        }} className="w-full h-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 border-none outline-none ring-0 shadow-none" />
                    </div>
                    <ErrorMessage show={errors.email}>Enter a valid email</ErrorMessage>
                </div>

                <div>
                    <div className={`w-full h-12 rounded-2xl px-1 flex items-center transition-colors duration-200 ${errors.password ? "bg-red-50 border border-red-400" : "bg-[#eeeeee] border border-transparent focus-within:border-neutral-400"}`}>
                        <Input type={seePassword ? "text" : "password"} aria-label="Password" placeholder="Password" value={password} onChange={(e) => {
                            setPassword(e.target.value);
                            if (errors.password) {
                                setErrors((prev) => ({ ...prev, password: false }));
                            }
                        }} className="w-full h-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 border-none outline-none ring-0 shadow-none" />
                        <button type="button" onClick={() => setSeePassword((prev) => !prev)} aria-label={seePassword ? "Hide password" : "Show password"} className="mr-2 text-neutral-600 hover:text-neutral-900 cursor-pointer"><PasswordIcon className="w-5 h-5" /></button>
                    </div>
                    <ErrorMessage show={errors.password}> Password must be at least 6 characters</ErrorMessage>
                </div>

                <button type="submit" className="w-full h-12 rounded-2xl bg-[#111111] cursor-pointer text-white text-sm font-medium transition-colors">Create account</button>
            </form>

            <div className="w-full mt-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-px flex-1 bg-neutral-200" />
                    <p className="text-xs text-neutral-400 select-none">or continue with</p>
                    <div className="h-px flex-1 bg-neutral-200" />
                </div>

                <button type="button" className="w-full h-12 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2.5 text-sm font-medium text-neutral-900 cursor-pointer">
                    <FcGoogle className="w-5 h-5" />
                    <p>Google</p>
                </button>
            </div>
        </div>
    );
}

export default Signup;
