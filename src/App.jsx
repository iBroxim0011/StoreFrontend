import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./pages/Home"
import Register from "./auth/Register"
import { AuthProvider } from "./auth/AuthContext"
import ProtectedRoute from "./auth/ProtectedRoute"

// ? pages
import Navbar from "./pages/Navbar"
import All from "./pages/All"
import Apparel from "./pages/Apparel"
import Pants from "./pages/Pants"
import Trosers from "./pages/Trosers"
import Sneakers from "./pages/Sneakers"
import Caps from "./pages/Caps"

const router = createBrowserRouter([
  {
    path: "/", element: <ProtectedRoute><Home /></ProtectedRoute>,
    children: [
      { index: true, element: <All /> },
      { path: "/apparel", element: <Apparel /> },
      { path: "/pants", element: <Pants /> },
      { path: "/trousers", element: <Trosers /> },
      { path: "/sneakers", element: <Sneakers /> },
      { path: "/caps", element: <Caps /> },
    ]
  },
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