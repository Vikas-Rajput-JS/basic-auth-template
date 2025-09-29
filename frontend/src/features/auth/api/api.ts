import axios from "axios"
let API_URL = "http://localhost:3000/"

export const registerUser  = async(payload:any)=>{
   try {
     let data = await axios.post(`${API_URL}auth/register`,payload)
    return data.data;
   } catch (error:any) {
    throw Error(error.response.data.message)
   }

}




export const loginUser  = async(payload:any)=>{
   try {
     let data = await axios.post(`${API_URL}auth/login`,payload)
    return data.data;
   } catch (error:any) {
    throw Error(error.response.data.message)
   }

}

export const createMFAToken  = async(payload:any)=>{
   try {
     let data = await axios.post(`${API_URL}auth/mfa-token`,payload)
    return data.data;
   } catch (error:any) {
    throw Error(error.response.data.message)
   }

}


export const getUserProfile = async()=>{
       try {
     let data = await axios.get(`${API_URL}auth/me`,{
        headers:{
        "Authorization":`Bearer ${localStorage.getItem("vite_token")}`
        }
     })
    return data.data;
   } catch (error:any) {
    throw Error(error.response.data.message)
   }
}