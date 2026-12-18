import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductApi } from '../services/apiService'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'
import { FaHeart, FaShoppingCart, FaArrowLeft, FaLeaf } from 'react-icons/fa'
import { toast } from 'react-toastify'

function View(){

  const {id}=useParams()
  const dispatch=useDispatch()
  const wishlist=useSelector(state=>state.wishlist)

  const [product,setProduct]=useState(null)
  const [loading,setLoading]=useState(true)

  useEffect(()=>{
    const getProduct=async()=>{
      setLoading(true)
      const response=await getProductApi(id)

      if(response.status===200){
        setProduct(response.data)
      }else{
        setProduct(null)
      }

      setLoading(false)
    }

    getProduct()
  },[id])

  const handleWishlist=()=>{
    const existingProduct=wishlist.find(item=>item.id===product.id)

    if(existingProduct){
      toast.warning("Plant already in wishlist!")
    }else{
      dispatch(addToWishlist(product))
      toast.success("Plant added to wishlist successfully!")
    }
  }

  const handleCart=()=>{
    dispatch(addToCart(product))
    toast.success("Plant added to cart successfully!")
  }

  return(
    <div className="container my-5">

      <Link to="/" className="text-success">
        <FaArrowLeft className="me-2"/>Back to Home
      </Link>

      {
        loading?
        <h4 className="text-center my-5">Loading...</h4>
        :
        product?
        <div className="row align-items-center mt-4">

          <div className="col-md-6 mb-4">

            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded-4 w-100"
              style={{height:'500px',objectFit:'cover'}}
            />

            {product.imageCredit &&
              <small className="text-secondary">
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

          <div className="col-md-6 p-4">

            <p className="text-success text-uppercase">
              {product.category}
            </p>

            <h1 className="display-4 fw-bold">
              {product.name}
            </h1>

            <h2 className="text-success my-3">
              ₹{product.price}
            </h2>

            <p className="text-secondary">
              {product.description}
            </p>

            <hr/>

            <h4>
              <FaLeaf className="me-2 text-success"/>
              Plant Care
            </h4>

            <p className="text-secondary">
              {product.care}
            </p>

            <div className="d-flex flex-column gap-3 mt-4">

              <button className="btn btn-success py-3"
                onClick={handleCart}>
                <FaShoppingCart className="me-2"/>
                Add to Cart
              </button>

              <button className="btn btn-outline-success py-3"
                onClick={handleWishlist}>
                <FaHeart className="me-2"/>
                Add to Wishlist
              </button>

            </div>
          </div>
        </div>
        :
        <h4 className="text-center my-5">
          Unable to load plant details
        </h4>
      }
    </div>
  )
}

export default View