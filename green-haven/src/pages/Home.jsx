import React, { useEffect, useState } from 'react'
import { FaArrowRight, FaTruck, FaHeart, FaShoppingCart } from 'react-icons/fa'
import { GiPlantSeed } from 'react-icons/gi'
import { FaLeaf } from 'react-icons/fa6'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/slices/productSlice'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

function Home(){

  const dispatch=useDispatch()
  const {allProducts,loading,error}=useSelector(state=>state.products)
  const wishlist=useSelector(state=>state.wishlist)

  const [searchKey,setSearchKey]=useState("")
  const [category,setCategory]=useState("All")
  const [currentpage,setCurrentpage]=useState(1)

  useEffect(()=>{
    dispatch(fetchProducts())
  },[dispatch])

  const filteredProducts=allProducts.filter(item=>
    item.name.toLowerCase().includes(searchKey.toLowerCase()) &&
    (category==="All" || item.category===category)
  )

  const productPerpage=8
  const totalpages=Math.ceil(filteredProducts.length/productPerpage)
  const currentpageLastIndex=currentpage*productPerpage
  const currentpageFirstIndex=currentpageLastIndex-productPerpage

  const visibleProductArray=filteredProducts.slice(
    currentpageFirstIndex,currentpageLastIndex
  )

  const navigateNextpage=()=>{
    if(currentpage<totalpages){
      setCurrentpage(currentpage+1)
    }
  }

  const navigatePrepage=()=>{
    if(currentpage>1){
      setCurrentpage(currentpage-1)
    }
  }

  const handleWishlist=(product)=>{
    const existingProduct=wishlist.find(item=>item.id===product.id)

    if(existingProduct){
      toast.warning("Plant already in wishlist!")
    }else{
      dispatch(addToWishlist(product))
      toast.success("Plant added to wishlist successfully!")
    }
  }

  const handleCart=(product)=>{
    dispatch(addToCart(product))
    toast.success("Plant added to cart successfully!")
  }

  return(
    <>
      {/* Hero Section */}
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6 p-4">
            <p className="text-success fw-semibold">
              WELCOME TO GREEN HAVEN
            </p>
            <h1 className="display-3 fw-bold">
              Bring Nature Closer to
              <span className="text-success fst-italic"> Your Home.</span>
            </h1>
            <p className="text-secondary my-4">
              Discover our beautiful collection of plants and create your own little green paradise.
            </p>
            <a href="#plants" className="btn btn-success px-4 py-3">
              Explore Plants <FaArrowRight className="ms-2"/>
            </a>
          </div>

          <div className="col-md-6">
            <img
  src="/landing.png"
  alt="Indoor Plants"
  className="img-fluid rounded-4 w-100"
  style={{height:'500px',objectFit:'cover'}}
/>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-4" style={{backgroundColor:'#DCE5D5'}}>
        <div className="container">
          <div className="row text-center">
            <div className="col-4">
              <GiPlantSeed className="fs-1 mb-2"/>
              <h5>Healthy Plants</h5>
            </div>
            <div className="col-4">
              <FaTruck className="fs-1 mb-2"/>
              <h5>Safe Delivery</h5>
            </div>
            <div className="col-4">
              <FaLeaf className="fs-1 mb-2"/>
              <h5>Eco Friendly</h5>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div id="plants" className="container my-5">

        <h1 className="text-center">Explore Our Plants</h1>

        <p className="text-center text-secondary">
          Find the perfect plant for your space.
        </p>

        {/* Search and Filter */}
        <div className="row my-4">
          <div className="col-md-8 mb-3">
            <input
              type="text"
              className="form-control p-3"
              placeholder="Search plants..."
              value={searchKey}
              onChange={e=>{
                setSearchKey(e.target.value)
                setCurrentpage(1)
              }}
            />
          </div>

          <div className="col-md-4 mb-3">
            <select
              className="form-select p-3"
              value={category}
              onChange={e=>{
                setCategory(e.target.value)
                setCurrentpage(1)
              }}
            >
              <option value="All">All Categories</option>
              <option value="Indoor">Indoor Plants</option>
              <option value="Outdoor">Outdoor Plants</option>
              <option value="Succulents">Succulents</option>
              <option value="Flowering">Flowering Plants</option>
              <option value="Cactus">Cactus</option>
            </select>
          </div>
        </div>

        {/* Product Cards */}
        {
          loading?
          <h4 className="text-center my-5">Loading...</h4>
          :
          error?
          <h4 className="text-center text-danger">{error}</h4>
          :
          <div className="row">
            {
              visibleProductArray.length>0?
              visibleProductArray.map(product=>(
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

                      <div className="d-flex justify-content-between mt-3">

                        <button className="btn btn-outline-danger"
                          onClick={()=>handleWishlist(product)}
                          aria-label="Add to wishlist">
                          <FaHeart/>
                        </button>

                        <button className="btn btn-success"
                          onClick={()=>handleCart(product)}
                          aria-label="Add to cart">
                          <FaShoppingCart/>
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
              :
              <h4 className="text-center my-5">
                No plants found
              </h4>
            }
          </div>
        }

        {/* Pagination */}
        {
          !loading && !error && totalpages>0 &&
          <div className="d-flex justify-content-center align-items-center gap-4 my-4">

            <button className="btn btn-success"
              onClick={navigatePrepage}
              disabled={currentpage===1}>
              Previous
            </button>

            <span>{currentpage} / {totalpages}</span>

            <button className="btn btn-success"
              onClick={navigateNextpage}
              disabled={currentpage===totalpages}>
              Next
            </button>

          </div>
        }
      </div>
    </>
  )
}

export default Home