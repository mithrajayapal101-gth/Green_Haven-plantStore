import axios from 'axios'

const axiosService=async(method,url,data)=>{
    const reqConfig={
        method,
        url,
        data,
        headers:{
            "Content-Type":"application/json"
        }
    }

    return await axios(reqConfig).then(response=>{
        return response
    }).catch(error=>{
        return error
    })
}

export default axiosService