import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'
import { FaTrash, FaShoppingCart, FaHeart } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

function Wishlist(){

  const wishlist=useSelector(state=>state.wishlist)
  const dispatch=useDispatch()

  const handleRemove=(id)=>{
    dispatch(removeFromWishlist(id))
    toast.success("Plant removed from wishlist")
  }

  const handleMoveToCart=(product)=>{
    dispatch(addToCart(product))
    dispatch(removeFromWishlist(product.id))
    toast.success("Plant moved to cart")
  }

  return(
    <div className="container my-5">

      <h1 className="text-center">My Wishlist</h1>

      <p className="text-center text-secondary">
        {wishlist.length} saved plants
      </p>

      {
        wishlist.length>0?
        <div className="row mt-4">
          {
            wishlist.map(product=>(
              <div className="col-lg-3 col-md-6 mb-4" key={product.id}>
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                  <Link to={`/view/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="card-img-top"
                      style={{height:'250px',objectFit:'cover'}}
                    />
                  </Link>

                  <div className="card-body">

                    <small className="text-secondary">
                      {product.category}
                    </small>

                    <h4 className="mt-2">{product.name}</h4>

                    <h5 className="text-success">
                      ₹{product.price}
                    </h5>

                    <div className="d-flex justify-content-between gap-2 mt-3">

                      <button className="btn btn-success"
                        onClick={()=>handleMoveToCart(product)}>
                        <FaShoppingCart className="me-2"/>
                        Move to Cart
                      </button>

                      <button className="btn btn-outline-danger"
                        onClick={()=>handleRemove(product.id)}
                        aria-label="Remove plant">
                        <FaTrash/>
                      </button>

                    </div>

                    {product.imageCredit &&
                      <small className="d-block text-secondary mt-3">
                        Photo: <a href={product.imageSource}
                          target="_blank" rel="noreferrer">
                          {product.imageCredit}
                        </a> | <a href={product.imageLicenseUrl}
                          target="_blank" rel="noreferrer">
                          {product.imageLicense}
                        </a>
                      </small>
                    }

                  </div>
                </div>
              </div>
            ))
          }
        </div>
        :
        <div className="text-center py-5">
          <FaHeart className="display-1 text-success mb-4"/>

          <h2>Your wishlist is empty</h2>

          <p className="text-secondary">
            Save your favourite plants here.
          </p>

          <Link to="/" className="btn btn-success px-4">
            Explore Plants
          </Link>
        </div>
      }
    </div>
  )
}

export default Wishlist