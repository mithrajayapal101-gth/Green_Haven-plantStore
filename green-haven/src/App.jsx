import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import View from './pages/View'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cartt'
import Pnf from './pages/Pnf'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

function App(){
  return(
    <div className="d-flex flex-column min-vh-100">
      <Header/>

      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/view/:id" element={<View/>}/>
          <Route path="/wishlist" element={<Wishlist/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="*" element={<Pnf/>}/>
        </Routes>
      </div>

      <Footer/>

      <ToastContainer
        position="top-center"
        autoClose={2000}
        theme="colored"
      />
    </div>
  )
}

export default App