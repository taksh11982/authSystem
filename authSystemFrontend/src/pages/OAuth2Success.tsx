import useAuth from '@/auth/store'
import { refreshToken1 } from '@/Services/AuthService';
import React, { useEffect } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';

function OAuth2Success() {
    const navigate= useNavigate();
    const [isRefreshing, setIsRefreshing] = React.useState(false);
    const changeLocalLoginData= useAuth((state)=>state.changeLocalLoginData);
    useEffect(()=>{
        async function getAccessToken() {
            try {
                if(!isRefreshing){
                setIsRefreshing(true);
                const responseLoginData = await refreshToken1();
                changeLocalLoginData(responseLoginData.accessToken, responseLoginData.user, true, false);
                toast.success("Login successful!");
                navigate("/dashboard");
            }
            } catch (error) {
                toast.error("Login failed. Please try again.");
            } finally{
                setIsRefreshing(false);
            }
        }
        getAccessToken();
    },[])
  return (
    <div className='m-10 flex justify-center items-center'>
      <h1>You have successfully logged in!</h1>
    </div>
  )
}

export default OAuth2Success
