import React from 'react'
import { Link } from 'react-router-dom'
import { GiPlantSeed } from 'react-icons/gi'
import { FaInstagram, FaFacebook, FaEnvelope } from 'react-icons/fa'

function Footer(){
  return(
    <footer className="text-white pt-5 pb-3" style={{backgroundColor:'#294936'}}>
      <div className="container">
        <div className="row">
          <div className="col-md-5 mb-4">
            <h3><GiPlantSeed className="me-2"/>Green Haven</h3>
            <p>Bring nature closer to your home with our beautiful collection of plants.</p>
            <p>Grow a little happiness.</p>
          </div>

          <div className="col-md-4 mb-4">
            <h4>Quick Links</h4>
            <Link to="/" className="text-white d-block mb-2">Home</Link>
            <Link to="/wishlist" className="text-white d-block mb-2">Wishlist</Link>
            <Link to="/cart" className="text-white d-block mb-2">Cart</Link>
          </div>

          <div className="col-md-3 mb-4">
            <h4>Follow Us</h4>
            <div className="d-flex gap-3 fs-4 mt-3">
              <FaInstagram/>
              <FaFacebook/>
              <FaEnvelope/>
            </div>
          </div>
        </div>

        <hr/>
        <p className="text-center mb-0">
          © 2026 Green Haven. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer