import axios from "axios";
import { useState } from "react"
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function SignUpPage() {

    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [Email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmpassword, setconfirmPassword] = useState("");
    const navigate = useNavigate()
    
    async function handleSignup() {
        
        
    
            try {
                await axios.post(import.meta.env.VITE_BACKEND_URL + "/users", {
                    firstName: firstName,
                    lastName: lastName,
                    Email: Email,
                    confirmpassword: confirmpassword,
                    password: password
                })
                toast.success("Registration Successful")
                navigate("/login")
            }
            catch (e) {
                toast.error(e.response?.data?.message || "Registration Failed")
            }

        
    }
    return (

        
        <div className="w-full h-screen bg-[url('/login2.jpg')] bg-center bg-cover flex items-center justify-center px-4">
        <div className="w-[65%] h-full hidden lg:block">
          {/* Optional left panel */}
        </div>
      
        <div className="w-[450px] h-[600px] backdrop-blur-md bg-white/30 rounded-[30px] shadow-2xl flex flex-col justify-center items-center px-6 text-base text-purple-900">
          
          <h1 className="text-3xl font-bold text-purple-800 mb-6 drop-shadow-sm">Sign Up</h1>
          
          <input
            placeholder="Enter your first name"
            onChange={(e) => {
              setFirstName(e.target.value);
            }}
            value={firstName}
            className="w-[300px] h-[50px] px-4 border border-purple-400 placeholder-purple-600 bg-purple-200 rounded-[30px] shadow-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300"
          />
      
          <input
            placeholder="Enter your last name"
            onChange={(e) => {
              setLastName(e.target.value);
            }}
            value={lastName}
            className="w-[300px] h-[50px] px-4 border border-purple-400 placeholder-purple-600 bg-purple-200 rounded-[30px] shadow-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300"
          />
      
          <input
            placeholder="Enter your Email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            value={Email}
            className="w-[300px] h-[50px] px-4 border border-purple-400 placeholder-purple-600 bg-purple-200 rounded-[30px] shadow-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300"
          />
      
          <input
            placeholder="Enter your password"
            type="password"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            value={password}
            className="w-[300px] h-[50px] px-4 border border-purple-400 placeholder-purple-600 bg-purple-200 rounded-[30px] shadow-lg mb-6 focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-300"
          />
      
          <button
            onClick={handleSignup}
            className="w-[300px] h-[50px] bg-gradient-to-r from-purple-400 to-purple-600 text-white font-semibold rounded-[30px] shadow-xl hover:scale-105 transition-transform duration-300"
          >
            Sign Up
          </button>
        </div>
      </div>
      
        
        
        

              
            
        
            
        
            
        
    )
}