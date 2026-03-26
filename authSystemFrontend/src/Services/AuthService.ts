import type RegisterData from "@/models/RegisterData"
import apiClient from "@/Config/ApiClient";
import type LoginData from "@/models/LoginData";
import type LoginResponseData from "@/models/LoginResponseData";
import type User from "@/models/User";
//register function
export const registerUser=async(signupData:RegisterData)=>{
    //api call to server to save data
   const response= await apiClient.post(`/auth/register`,signupData);
   return response.data;
};

//login 
export const loginUser=async(loginData:LoginData)=>{
    const response= await apiClient.post<LoginResponseData>(`/auth/login`,loginData);
    return response.data;
}
//get current login user
//ret refresh token

export const logoutUser=async()=>{
    const response= await apiClient.post(`/auth/logout`);
    return response.data;
}

export const getCurrentUser=async(emailId:string |undefined)=>{
    const response= await apiClient.get<User>(`/users/email/${emailId}`);
    return response.data;
}
export const refreshToken1=async()=>{
    const response= await apiClient.post<LoginResponseData>(`/auth/refresh`);
    return response.data;
}