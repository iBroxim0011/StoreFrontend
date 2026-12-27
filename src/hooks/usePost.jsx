import { useState } from "react"
import api from "../auth/api"

export default function usePost(url) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const post = async (body) => {
        setLoading(true)
        setError(null)
        try {
            const res = await api.post(url, body);
            return res.data
        } catch (error) {
            setError(error.response?.data?.detail || error.message)
            return null
        } finally {
            setLoading(false)
        }
    }
    return { post, loading, error }
}