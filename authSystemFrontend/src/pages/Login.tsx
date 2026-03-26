import { Link, useNavigate } from "react-router"
import { CheckCircle2Icon, Github } from "lucide-react"
import { Button } from "../components/ui/button"
import type LoginData from "@/models/LoginData"
import {  useState } from "react";
import toast from "react-hot-toast";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import useAuth from "@/auth/store";
import OAuth2Buttons from "@/components/ui/OAuth2Buttons";
function Login() {
  const [loginData,setLoginData]=useState<LoginData>({
    email:"",
    password:"",
  });
  const [loading,setLoading]=useState<boolean>(false);
  const [error,setError]=useState<any>(null);
  const navigate= useNavigate();
  const login=useAuth((state)=>state.login);
  const handleInputChange=(event:React.ChangeEvent<HTMLInputElement>)=>{
    setLoginData((abc)=>({
      ...abc,
      [event.target.name]:event.target.value,
    }));
  }
  const handleFormSubmit=async(event:React.FormEvent)=>{
    event.preventDefault();
    console.log(loginData);
    //validation
    if(loginData.email.trim()===""){
      toast.error("Email is Required!");
      return;
    }
    if(loginData.password.trim()===""){
      toast.error("Password is Required!");
      return;
    }
    try{
      setLoading(true);
      const userData = await login(loginData);  
      // const userData=await loginUser(loginData);
      toast.success("Login successful!");
      //console.log(userData);
      //save the current user information
      //local storage data store
      navigate("/dashboard");
    }catch(error){
      console.log(error);
      setError(error);
    }finally{
      setLoading(false);
    }
  }
  return (
    <main className="min-h-[calc(100vh-44px)] bg-background px-4 py-12 text-foreground md:px-6">
      <section className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
        <div className="mb-6 space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="text-sm text-muted-foreground">
            Sign in to continue managing your Auth App securely.
          </p>
        </div>
        
       {error && (
         <div>
          <Alert variant={'destructive'}>
            <CheckCircle2Icon />
            <AlertTitle>{
              error?.response ? error?.response?.data?.message: error?.message 
            }</AlertTitle>
          </Alert>
        </div>)}

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              value={loginData.email}
              onChange={handleInputChange}
              type="email"
              placeholder="you@example.com"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>

          <Button disabled={loading} type="submit" className="mt-1 h-10 w-full">
            {loading ? <><Spinner /> Loading...</> : "Login"}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          <span>OR CONTINUE WITH</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <OAuth2Buttons/>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link to="/signup" className="font-medium text-foreground hover:underline">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  )
}

export default Login
