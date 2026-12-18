import axiosService from './axiosService'

const serverURL="http://localhost:3000"

export const getAllProductApi=async()=>{
    return await axiosService("GET",`${serverURL}/products`,"")
}

export const getProductApi=async(id)=>{
    return await axiosService("GET",`${serverURL}/products/${id}`,"")
}