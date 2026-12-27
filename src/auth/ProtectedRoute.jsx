import { Navigate } from "react-router-dom"
import { useAuth } from "./useAuth"

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) {
        return <p>loading...</p>
    }
    if (!user) {
        return <Navigate to="/register/login" replace />
    }
    return children
}

export default ProtectedRoute