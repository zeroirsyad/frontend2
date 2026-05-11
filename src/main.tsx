import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import './index.css'

import App from './App.tsx'
import Penukaran from './user/penukaran.tsx'
import Signin from './auth/signin.tsx'
import Signup from "./auth/signup.tsx"
import Dashboard from './admin/dashbord.tsx'
import AuthSuccess from './auth/success.tsx'
import { AuthProvider } from './context/AuthContext.tsx'
import ProtectedRoute from './components/ProtectedRoute.tsx'

const route = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/signin", element: <Signin /> },
  { path: "/signup", element: <Signup /> },
  { path: "/auth/success", element: <AuthSuccess /> },
  {
    path: "/penukaran",
    element: (
      <ProtectedRoute requiredRole="user">
        <Penukaran />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute requiredRole="admin">
        <Dashboard />
      </ProtectedRoute>
    ),
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={route} />
    </AuthProvider>
  </StrictMode>,
)
