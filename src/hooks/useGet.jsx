import { useState, useEffect, useCallback } from "react"
import api from "../auth/api"

export default function useGet(url) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const fetchdata = useCallback(async () => {
        setLoading(true)
        try {
            const res = await api.get(url)
            setData(res.data)
            setError(null)

        } catch (error) {
            setError(error.response?.data?.detail || error.message)
        } finally {
            setLoading(false)
        }
    }, [url])
    useEffect(() => {
        fetchdata()
    }, [fetchdata])
    return { data, loading, error, refetch: fetchdata };
}

