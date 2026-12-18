import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getAllProductApi } from '../../services/apiService'

export const fetchProducts=createAsyncThunk("products/fetchProducts",async()=>{
    const response=await getAllProductApi()
    if(response.status===200){
        return response.data
    }
    throw new Error("Failed to fetch products")
})

const productSlice=createSlice({
    name:"products",
    initialState:{
        allProducts:[],
        loading:false,
        error:""
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.pending,(state)=>{
            state.loading=true
            state.error=""
        })
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.loading=false
            state.allProducts=action.payload
        })
        builder.addCase(fetchProducts.rejected,(state)=>{
            state.loading=false
            state.error="Failed to fetch products"
        })
    }
})

export default productSlice.reducer