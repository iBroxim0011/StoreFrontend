import { useState, useEffect, useCallback } from "react"
import api from "../auth/api"


export default function useDelete(url) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const remove = async (id) => {
        setLoading(true);
        setError(null);
        try {
            await api.delete(`${url}/${id}`);
            return true;
        } catch (err) {
            setError(err.response?.data?.detail || err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    return { remove, loading, error };
}