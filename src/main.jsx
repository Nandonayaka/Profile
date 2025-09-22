import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Login from './Pages/Login'
import Register from './pages/register'
import Produk from './pages/produk'





const router = createBrowserRouter ([
{
    path: "/",
    element: ""
},
{
  path: "/login",
  element: <Login> </Login>
},
{
  path: "/register",
  element: <Register></Register>
},
{
  path: "/card",
  element: <Produk></Produk>
},



])

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
