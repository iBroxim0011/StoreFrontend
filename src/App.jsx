import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./pages/Home"
import Register from "./auth/Register"
import { AuthProvider } from "./auth/AuthContext"
import ProtectedRoute from "./auth/ProtectedRoute"

const router = createBrowserRouter([
  { path: "/", element: <ProtectedRoute><Home /></ProtectedRoute> },
  {
    path: "/register",
    element: <Register />
  }
])

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App 