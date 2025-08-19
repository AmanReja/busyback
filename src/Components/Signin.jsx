import React, { useState } from "react";
import apple from "../assets/icons/apple.svg";
import google from "../assets/icons/google.svg";
import play from "../assets/images/play.png";
import busybox from "../assets/icons/busybox.png";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast, Bounce, Slide } from "react-toastify";
import creditcard from "../assets/images/credit.png"
import { card } from "@heroui/react";
import Group from "../assets/images/Group.png"


// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Code, Eye, EyeOff } from "lucide-react"


const Signin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [chengepos, seChangepos] = useState(false);
  const [checkpass, setCheckpass] = useState(false);
  



  const handelchange = () => {
    seChangepos((prev) => !prev)
  }

  const handelcheckpass = () => {
    setCheckpass((prev) => !prev)
  }




  const login = async(e) => {
    e.preventDefault()

    const olduser = {
      login_id:email,
      password:pass
    }

    const request = {
      method:"post",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(olduser)
    }





    const res = await fetch(`http://192.168.1.39:3000/v1/user/login`,request);

    const data = await res.json()
    // console.log(data.token);
    const user = localStorage.setItem("User",data.token)

    if (res.status===200) {

      alert("login sucessfull")
      navigate("/dashboard/summery?login=success");
      
    }

    if (res.status===401) {
      alert("invalid credentials")
      
    }




     

    // const admin = {
    //   email: "Aman@busybox.in",
    //   pass: "busy@123",
    // };
    // if (email == admin.email && pass == admin.pass) {
    //   navigate("/dashboard/summery?login=success");
    // } else {
    //   toast.error("🦄 wrong pass and email", {
    //     position: "top-right",
    //     autoClose: 5000,
    //     hideProgressBar: false,
    //     closeOnClick: false,
    //     pauseOnHover: true,
    //     draggable: true,
    //     progress: undefined,
    //     theme: "light",
    //     transition: Slide,
    //   });
    // }
  };
  return (
    <>
      <ToastContainer></ToastContainer>
      <div className="min-h-screen w-full border bg-red-400 flex">
      {/* Left side - Purple gradient with branding */}
      <div className="bg-gradient-to-br w-full md:w-[65%] from-violet-600 via-purple-700 to-purple-900 flex flex-col justify-center items-center text-white p-12 relative overflow-hidden">

{/* === Decorative Background === */}
<div className="absolute top-20 right-20 w-8 h-8 bg-white/20 rounded-full animate-pulse"></div>
<div className="absolute top-40 right-32 w-4 h-4 bg-white/30 rounded-full animate-bounce"></div>
<div className="absolute bottom-32 left-20 w-6 h-6 bg-white/25 rounded-full animate-ping"></div>
<div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent pointer-events-none"></div>

{/* === Logo === */}
<div className="flex items-center gap-3 mb-12">
  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-lg">B</div>
  <h1 className="text-4xl font-extrabold tracking-wide drop-shadow-lg">Busybox</h1>
</div>

{/* === Illustration === */}
<div className="w-80 h-80 bg-white rounded-full flex items-center justify-center mb-12 shadow-[0_0_60px_rgba(255,255,255,0.3)] relative overflow-hidden">
  <img src={Group} alt="Illustration" className="w-[200px] h-[200px] drop-shadow-2xl animate-float" />
</div>

{/* === Text Content === */}
<div className="text-center max-w-md space-y-4">
  <h2 style={{ fontFamily: "Delius" }} className="text-4xl font-extrabold tracking-wide">Welcome to Busybox</h2>
  <h3 style={{ fontFamily: "Delius" }} className="text-2xl font-medium text-purple-100">The world of <span className="font-thin text-4xl  text-lime-500">newage banking starts here</span></h3>
 
</div>

{/* === Stats Section === */}
<div className="flex flex-wrap justify-center items-center gap-6 mt-8">
  {[
    {
      icon: (
        <path d="M12,23A1,1 0 0,1 11,22V19H7A2,2 0 0,1 5,17V7A2,2 0 0,1 7,5H21A2,2 0 0,1 23,7V17A2,2 0 0,1 21,19H16.9L13.2,22.71C13,22.89 12.76,23 12.5,23H12M13,17V20.08L16.08,17H21V7H7V17H13M3,15H1V3A2,2 0 0,1 3,1H19V3H3V15M9,9H19V11H9V9M9,13H17V15H9V13Z" />
      ),
      value: "1M+",
      label: "Registered Businesses",
    },
    {
      icon: (
        <path d="M2.5 19.6L3.8 20.2V11.2L1.4 17C1 18.1 1.5 19.2 2.5 19.6M15.2 4.8L20.2 16.8L12.9 19.8L7.9 7.9V7.8L15.2 4.8M15.3 2.8C15 2.8 14.8 2.8 14.5 2.9L7.1 6C6.4 6.3 5.9 7 5.9 7.8C5.9 8 5.9 8.3 6 8.6L11 20.5C11.3 21.3 12 21.7 12.8 21.7C13.1 21.7 13.3 21.7 13.6 21.6L21 18.5C22 18.1 22.5 16.9 22.1 15.9L17.1 4C16.8 3.2 16 2.8 15.3 2.8M10.5 9.9C9.9 9.9 9.5 9.5 9.5 8.9S9.9 7.9 10.5 7.9C11.1 7.9 11.5 8.4 11.5 8.9S11.1 9.9 10.5 9.9M5.9 19.8C5.9 20.9 6.8 21.8 7.9 21.8H9.3L5.9 13.5V19.8Z" />
      ),
      value: "$1B+",
      label: "Monthly Payment Value",
    },
    {
      icon: (
        <path d="M5.68,19.74C7.16,20.95 9,21.75 11,21.95V19.93C9.54,19.75 8.21,19.17 7.1,18.31M13,19.93V21.95C15,21.75 16.84,20.95 18.32,19.74L16.89,18.31C15.79,19.17 14.46,19.75 13,19.93M18.31,16.9L19.74,18.33C20.95,16.85 21.75,15 21.95,13H19.93C19.75,14.46 19.17,15.79 18.31,16.9M15,12A3,3 0 0,0 12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12M4.07,13H2.05C2.25,15 3.05,16.84 4.26,18.32L5.69,16.89C4.83,15.79 4.25,14.46 4.07,13M5.69,7.1L4.26,5.68C3.05,7.16 2.25,9 2.05,11H4.07C4.25,9.54 4.83,8.21 5.69,7.1M19.93,11H21.95C21.75,9 20.95,7.16 19.74,5.68L18.31,7.1C19.17,8.21 19.75,9.54 19.93,11M18.32,4.26C16.84,3.05 15,2.25 13,2.05V4.07C14.46,4.25 15.79,4.83 16.9,5.69M11,4.07V2.05C9,2.25 7.16,3.05 5.68,4.26L7.1,5.69C8.21,4.83 9.54,4.25 11,4.07Z" />
      ),
      value: "1M+",
      label: "Daily Transactions",
    },
  ].map((stat, index) => (
    <a
      key={index}
      href="#"
      className="flex h-24 w-60 flex-col items-center justify-center rounded-xl 
                 bg-white/10 backdrop-blur-lg border border-white/20 shadow-lg
                 hover:scale-105 transition-transform duration-200 ease-in-out"
    >
      <div className="flex flex-row items-center justify-center">
        <svg className="mr-3 fill-white" xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24">
          {stat.icon}
        </svg>
        <span className="font-bold text-white">{stat.value}</span>
      </div>
      <div className="mt-2 text-sm text-white/80">{stat.label}</div>
    </a>
  ))}
</div>

{/* === Button === */}
<button className="mt-8 px-6 py-3 bg-white text-purple-800 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300 font-semibold">
  Get Started
</button>
</div>


      {/* Right side - Sign up form */}
      <form onSubmit={(e)=>{login(e)}} className="flex-1  flex flex-col w-[40%]  justify-center items-center bg-white p-12">
        <div className="w-full max-w-md rounded-[12px] shadow-xl  p-6">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
             Signup
            </h1>
          </div>

          {/* Social login buttons */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              variant="outline"
              className="h-12  border-gray-200 border-1 rounded-xl  hover:bg-gray-50 flex items-center justify-center gap-2 bg-transparent"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="text-sm">Sign up with Google</span>
            </button>
            <button
              variant="outline"
              className="h-12  border-1 rounded-xl border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-2 bg-transparent"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="text-sm">Sign up with GitHub</span>
            </button>
          </div>

          {/* Form */}
          <div className="space-y-6 ">
           

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="text"
                value={email}
                placeholder="example@gmail.com"
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 placeholder:text-[15px] w-full rounded-[5px] focus:ring-2 pl-[5px] shadow-md outline-none bg-gray-100 border-gray-200 focus:border-purple-400 focus:ring-purple-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={checkpass ? "text" : "password"}
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder="Enter Your Password"
                  className="h-12 w-full placeholder:text-[15px] rounded-[5px] focus:ring-2 pl-[5px] shadow-md outline-none  bg-gray-100 border-gray-200 focus:border-purple-400 focus:ring-purple-400"
                />
                <button
                  type="button"
                  onClick={() => setCheckpass(true)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {/* {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />} */}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input type="checkbox" id="terms"  className="border-gray-300" />
              <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer">
                I accept the Terms & Conditions
              </label>
            </div>

            <button type="submit"
              className="w-full h-12 bg-purple-600 hover:bg-purple-700 rounded-xl shadow-2xs text-white font-semibold text-base"
              size="lg"
            >
              SIGN UP
            </button>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Own an Account?{" "}
                <a href="#" className="text-purple-600 hover:text-purple-700 font-semibold">
                  JUMP RIGHT IN
                </a>
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
    </>
  );
};

export default Signin;
