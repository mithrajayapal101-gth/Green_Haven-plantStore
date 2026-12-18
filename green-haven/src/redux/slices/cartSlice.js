import { createSlice } from '@reduxjs/toolkit'

const cartSlice=createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        addToCart:(state,action)=>{
            const existingProduct=state.find(item=>item.id===action.payload.id)
            if(existingProduct){
                existingProduct.quantity+=1
            }else{
                state.push({...action.payload,quantity:1})
            }
        },
        removeFromCart:(state,action)=>{
            return state.filter(item=>item.id!==action.payload)
        },
        incrementQuantity:(state,action)=>{
            const product=state.find(item=>item.id===action.payload)
            if(product){
                product.quantity+=1
            }
        },
        decrementQuantity:(state,action)=>{
            const product=state.find(item=>item.id===action.payload)
            if(product && product.quantity>1){
                product.quantity-=1
            }
        },
        emptyCart:()=>{
            return []
        }
    }
})

export const {addToCart,removeFromCart,incrementQuantity,decrementQuantity,emptyCart}=cartSlice.actions

export default cartSlice.reducer