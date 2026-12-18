import React from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaShoppingCart } from 'react-icons/fa'
import { GiPlantSeed } from 'react-icons/gi'
import { useSelector } from 'react-redux'

function Header(){

  const wishlist=useSelector(state=>state.wishlist)
  const cart=useSelector(state=>state.cart)

  return(
    <nav className="navbar navbar-expand-lg navbar-dark px-4 py-3" style={{backgroundColor:'#294936'}}>
      <div className="container">
        <Link to="/" className="navbar-brand fs-3" style={{fontFamily:'Playfair Display'}}>
          <GiPlantSeed className="me-2"/>
          Green Haven
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto align-items-center gap-4">
            <Link to="/" className="nav-link text-white">
              Home
            </Link>

            <Link to="/wishlist" className="nav-link text-white">
              <FaHeart className="fs-5"/>
              <span className="badge rounded-pill ms-1" style={{backgroundColor:'#8FA98B'}}>
                {wishlist.length}
              </span>
            </Link>

            <Link to="/cart" className="nav-link text-white">
              <FaShoppingCart className="fs-5"/>
              <span className="badge rounded-pill ms-1" style={{backgroundColor:'#8FA98B'}}>
                {cart.length}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header