import useAuth from "@/auth/store";
import {  refreshToken1 } from "@/Services/AuthService";
import axios from "axios";

import { use } from "react";
const apiClient=axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL||     "http://localhost:8081/api/v1",
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials:true,
    timeout: 10000
});
//every request will have access token in header
apiClient.interceptors.request.use((config)=>{
    const accessToken = useAuth.getState().accessToken;
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
    });
let isRefreshing = false;
let pending: any[] = [];
function queueRequest(request:any) {
    pending.push(request);  
}
function resolveQueue(token:string) {
    pending.forEach((callback) => callback(token));
    pending = [];
}
//response interceptor for handling errors globally
apiClient.interceptors.response.use((response)=>{
    return response;
},async(error)=>{ 
    const is401 = error.response?.status === 401;
    const originalRequest = error.config;
    if(!is401 || originalRequest._retry){
        return Promise.reject(error);
    }
    //we will try to refresh token here
    if(isRefreshing){
        return new Promise((resolve,reject)=>{
            queueRequest((token:string)=>{
                if(!token) return reject();
                originalRequest.headers.Authorization = `Bearer ${token}`;
                resolve(apiClient(originalRequest));
            });
        }); 
    }
    //start refresh
    isRefreshing = true;
    try {
        const loginResponseData = await refreshToken1();
        const newAccessToken = loginResponseData.accessToken;
        if(!newAccessToken){
            throw new Error("no access token is received");
        }
        useAuth.getState().changeLocalLoginData(newAccessToken, loginResponseData.user, true, false);
        resolveQueue(newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);
    } catch (error) {
        resolveQueue("");
        useAuth.getState().logout(true);
        return Promise.reject(error);
    } finally{
        isRefreshing = false;
    }
}
);
export default apiClient;
