import { useState, useEffect, useCallback } from "react"
import api from "../auth/api"

export default function usePut(url) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const put = async (id, body) => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.put(`${url}/${id}`, body);
            return res.data;
        } catch (err) {
            setError(err.response?.data?.detail || err.message);
            return null;
        } finally {
            setLoading(false);
        }
    };

    return { put, loading, error };
}