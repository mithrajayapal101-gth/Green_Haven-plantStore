import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, incrementQuantity, decrementQuantity, emptyCart } from '../redux/slices/cartSlice'
import { FaTrash, FaShoppingCart, FaPlus, FaMinus } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

function Cart(){

  const cart=useSelector(state=>state.cart)
  const dispatch=useDispatch()

  const totalAmount=cart.reduce((total,item)=>
    total+item.price*item.quantity,0
  )

  const totalQuantity=cart.reduce((total,item)=>
    total+item.quantity,0
  )

  const handleRemove=(id)=>{
    dispatch(removeFromCart(id))
    toast.success("Plant removed from cart")
  }

  const handleEmptyCart=()=>{
    if(window.confirm("Are you sure you want to empty the cart?")){
      dispatch(emptyCart())
      toast.success("Cart is empty")
    }
  }

  return(
    <div className="container my-5">

      <h1 className="text-center mb-5">My Cart</h1>

      {
        cart.length>0?
        <div className="row">

          {/* Cart Products */}
          <div className="col-lg-8 mb-4">
            <div className="table-responsive shadow-sm rounded-3">
              <table className="table align-middle text-center mb-0">

                <thead className="table-success">
                  <tr>
                    <th>Product</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Remove</th>
                  </tr>
                </thead>

                <tbody>
                  {
                    cart.map(product=>(
                      <tr key={product.id}>

                        <td>
                          <Link to={`/view/${product.id}`}>
                            <img
                              src={product.image}
                              alt={product.name}
                              className="rounded-3"
                              style={{width:'80px',height:'90px',objectFit:'cover'}}
                            />
                          </Link>

                          {product.imageCredit &&
                            <small className="d-block text-secondary">
                              <a href={product.imageSource}
                                target="_blank" rel="noreferrer">
                                {product.imageCredit}
                              </a>
                              <a href={product.imageLicenseUrl}
                                target="_blank" rel="noreferrer"
                                className="d-block">
                                {product.imageLicense}
                              </a>
                            </small>
                          }
                        </td>

                        <td>{product.name}</td>

                        <td>₹{product.price}</td>

                        <td>
                          <div className="d-flex justify-content-center align-items-center gap-2">

                            <button className="btn btn-sm btn-outline-success"
                              disabled={product.quantity===1}
                              onClick={()=>dispatch(decrementQuantity(product.id))}
                              aria-label="Decrease quantity">
                              <FaMinus/>
                            </button>

                            <span>{product.quantity}</span>

                            <button className="btn btn-sm btn-outline-success"
                              onClick={()=>dispatch(incrementQuantity(product.id))}
                              aria-label="Increase quantity">
                              <FaPlus/>
                            </button>

                          </div>
                        </td>

                        <td>
                          ₹{product.price*product.quantity}
                        </td>

                        <td>
                          <button className="btn btn-outline-danger btn-sm"
                            onClick={()=>handleRemove(product.id)}
                            aria-label="Remove plant">
                            <FaTrash/>
                          </button>
                        </td>

                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          </div>

          {/* Cart Summary */}
          <div className="col-lg-4">

            <div className="card border-0 shadow-sm rounded-4 p-4">

              <h3>Cart Summary</h3>

              <hr/>

              <div className="d-flex justify-content-between">
                <p>Total Products</p>
                <p>{cart.length}</p>
              </div>

              <div className="d-flex justify-content-between">
                <p>Total Quantity</p>
                <p>{totalQuantity}</p>
              </div>

              <hr/>

              <div className="d-flex justify-content-between">
                <h5>Total Amount</h5>
                <h5 className="text-success">
                  ₹{totalAmount}
                </h5>
              </div>

              <button className="btn btn-outline-danger w-100 mt-3"
                onClick={handleEmptyCart}>
                Empty Cart
              </button>

              <Link to="/" className="btn btn-success w-100 mt-3">
                Continue Shopping
              </Link>

            </div>
          </div>

        </div>
        :
        <div className="text-center py-5">

          <FaShoppingCart className="display-1 text-success mb-4"/>

          <h2>Your cart is empty</h2>

          <p className="text-secondary">
            Add some beautiful plants to your cart.
          </p>

          <Link to="/" className="btn btn-success px-4">
            Explore Plants
          </Link>

        </div>
      }

    </div>
  )
}

export default Cart