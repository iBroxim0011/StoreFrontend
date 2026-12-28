import { createContext, useState, useEffect } from "react"
import api from "./api"

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            setLoading(false)
            return
        }
        api
            .get("/auth/me")
            .then((res) => setUser(res.data))
            .catch((err) => localStorage.removeItem("token"))
            .finally(() => setLoading(false))
    }, [])

    async function login(email, password) {
        const res = await api.post("/auth/login", { email, password })
        localStorage.setItem("token", res.data.access_token)
        localStorage.setItem("refresh_token", res.data.refresh_token)
        const me = await api.get("/auth/me")
        setUser(me.data)
    }

    function logout() {
        localStorage.removeItem("token")
        localStorage.removeItem("refresh_token")
        setUser(null)
    }

    async function signup(name, email, password) {
        await api.post("/auth/signup", { name, email, password })
    }
    async function googleLogin(googleToken) {
        const res = await api.post("/auth/google", { token: googleToken })
        localStorage.setItem("token", res.data.access_token)
        localStorage.setItem("refresh_token", res.data.refresh_token)
        const me = await api.get("/auth/me")
        setUser(me.data)
    }
    return (
        <AuthContext.Provider value={{ user, loading, login, signup, logout, googleLogin }}>
            {children}
        </AuthContext.Provider>
    )
}