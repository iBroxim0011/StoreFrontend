import axios from "axios";
const api = axios.create({
    baseURL: "http://127.0.0.1:8000",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config

        const isAuthUrl = original.url.includes("/login") || original.url.includes("/refresh")
        if (error.response?.status !== 401 || original._retry || isAuthUrl) {
            return Promise.reject(error)
        }

        original._retry = true
        const refreshToken = localStorage.getItem("refresh_token")

        if (!refreshToken) {
            localStorage.removeItem("token")
            window.location.href = "/register/login"
            return Promise.reject(error)
        }

        try {
            const res = await axios.post(`${BASE_URL}/refresh`, { refresh_token: refreshToken })
            localStorage.setItem("token", res.data.access_token)
            original.headers.Authorization = `Bearer ${res.data.access_token}`
            return api(original)
        } catch (err) {
            localStorage.removeItem("token")
            localStorage.removeItem("refresh_token")
            window.location.href = "/register/login"
            return Promise.reject(err)
        }
    }
)

export default api