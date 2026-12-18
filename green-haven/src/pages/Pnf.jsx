import React from 'react'
import { Link } from 'react-router-dom'

function Pnf(){
  return(
    <div className="container text-center my-5 py-5">
      <h1 className="display-1 fw-bold">404</h1>
      <h2>Page Not Found</h2>
      <p>Oops! This page seems to have lost its roots.</p>
      <Link to="/" className="btn text-white" style={{backgroundColor:'#294936'}}>
        Back to Home
      </Link>
    </div>
  )
}

export default Pnf