import { Link, useNavigate } from "react-router"
import { CheckCircle2Icon, Github } from "lucide-react"
import { Button } from "../components/ui/button"
import React, { useState } from "react"
import toast from 'react-hot-toast';
import type RegisterData from "@/models/RegisterData";
import { registerUser } from "@/Services/AuthService";
import { Alert, AlertTitle } from "@/components/ui/alert";
import OAuth2Buttons from "@/components/ui/OAuth2Buttons";
function Signup() {
  const[data,setData]=useState<RegisterData>({
    name:"",
    email:"",
    password:""
  });

 
  const [loading,setLoading]=useState<boolean>(false);
  const [error,setError]=useState<any>(null);
  const navigate= useNavigate();
  const handleInputChange = (event:React.ChangeEvent<HTMLInputElement>)=>{
      // console.log(event.target.name);
      // console.log(event.target.value);
      setData((abc)=>({
        ...abc,
        [event.target.name]:event.target.value,
      }));
  }
  const handleFormSubmit=async(event:React.FormEvent)=>{
    event.preventDefault();
    console.log(data);
    //validation
    if(data.name.trim()===""){
      toast.error("Name is Required!");
      return;
    }
    if(data.email.trim()===""){
      toast.error("Email is Required!");
      return;
    }
    if(data.password.trim()===""){
      toast.error("Password is Required!");
      return;
    }
    //form submit for registration
    try{
      setError(null);
      const result=await registerUser(data);
      console.log(result);
      toast.success("user registered successfully");
      setData({
        name:"",
        email:"",
        password:""
      });
      //navigate to login page
      navigate("/login")
    } catch(error){
        console.log(error);
        setError(error);
        toast.error("error in registering the user..")
    }
  };
  return (
    <main className="min-h-[calc(100vh-44px)] bg-background px-4 py-12 text-foreground md:px-6">
      <section className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
        <div className="mb-6 space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
          <p className="text-sm text-muted-foreground">
            Join Auth App and start securing your users in minutes.
          </p>
        </div>

        {error && (
          <div className="mb-4">
            <Alert variant={'destructive'}>
              <CheckCircle2Icon />
              <AlertTitle>{error?.response?.data?.message}</AlertTitle>
            </Alert>
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              name="name"
              value={data.name}
              onChange={handleInputChange}
              type="text"
              placeholder="Your full name"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={data.email}
              onChange={handleInputChange}
              placeholder="you@example.com"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              value={data.password}
              onChange={handleInputChange}
              placeholder="Create a strong password"
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            />
          </div>

          <Button type="submit" className="mt-1 h-10 w-full">
            Create Account
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          <span>OR CONTINUE WITH</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <OAuth2Buttons/>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-foreground hover:underline">
            Sign in
          </Link>
        </p>
      </section>
    </main>
  )
}

export default Signup
