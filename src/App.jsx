import './App.css'

import { Routes, Route, Link, NavLink } from "react-router"

import Home from "./pages/Home.jsx"
import Login from "./pages/Login.jsx"
import NotFound from "./pages/NotFound.jsx"
import Product from "./pages/Product.jsx"
import Products from "./pages/Products.jsx"


function Navigation(){
  return (
    <nav className='flex gap-4 items-center p-4 bg-gray-200'>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/login">Login</NavLink>
    </nav>
  )
}


export default function App() {
  return (
    <div>
      <Navigation />
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}