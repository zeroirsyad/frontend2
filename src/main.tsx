import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import './index.css'

import App from './App.tsx'
import Penukaran from './user/penukaran.tsx'
import Signin from './auth/signin.tsx'
import Signup from "./auth/signup.tsx"
import Dashboard from './admin/dashbord.tsx'

const route = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/penukaran", element: <Penukaran /> },
  { path: "/signin", element: <Signin /> },
  { path: "/signup", element: <Signup /> },
  {
    path: "/dashboard",
    element: <Dashboard />
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={route} />
  </StrictMode>,
)
