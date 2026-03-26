import type LoginData from '@/models/LoginData';
import type LoginResponseData from '@/models/LoginResponseData';
import type User from '@/models/User';
import { loginUser, logoutUser } from '@/Services/AuthService';
import {create} from 'zustand';
import { persist } from 'zustand/middleware';
const LOCAL_KEY = "app_state";
//type AuthStatus = "idle" | "authenticating" | "authenticated" | "anonymous";



//global auth state
type AuthState = {
    accessToken: string | null;
    user: User | null;
    authStatus: boolean;
    authLoading: boolean;
    login: (loginData: LoginData)=>Promise<LoginResponseData>;
    logout: (silent:boolean)=> void;
    checkLogin:()=>boolean;
    changeLocalLoginData: (accessToken:string, user:User,authStatus:boolean,authLoading:boolean) => void;
}

// main logic for global state
const useAuth = create<AuthState>()(persist(
    (set,get) => ({
    accessToken: null,
    user: null,
    authStatus: false,
    authLoading: false,
    login:async(loginData)=>{
        console.log("started login...");
        set({authLoading:true});
        try{
            const loginResponseData = await loginUser(loginData);
        console.log("login response data", loginResponseData);
        set({
            accessToken: loginResponseData.accessToken,
            user: loginResponseData.user,
            authStatus: true,
            authLoading: false
        });
        return loginResponseData;
        } catch(error){
            console.log(error);
            throw error;
        }   
    },
    logout:async(silent=false)=>{
        try {
            set({authLoading:true});
            await logoutUser();
            set({
                accessToken: null,
                user: null,
                authStatus: false,
            });
        } catch (error) {
            console.log(error);
        } finally{
            set({authLoading:false});
        }
    
        
    },
    checkLogin:()=>{
        if(get().accessToken && get().authStatus){
            return true;
        } else {
            return false;
        }
    },
    changeLocalLoginData:(accessToken,user,authStatus,authLoading)=>{
        set({
            accessToken,
            user,
            authStatus,
            authLoading
        });
    }   
}),{
    name: LOCAL_KEY,
}
));
export default useAuth;