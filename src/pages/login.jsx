import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

export default function LoginPage() {
    const [Email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    async function handleLogin() {
        console.log(Email)
        console.log(password)
        try {
             const response = await axios.post(import.meta.env.VITE_BACKEND_URL+"/users/login", {
            Email: Email,
            password : password
             }
                 
            )
            toast.success("Login Successful")
            console.log(response.data) 
            localStorage.setItem("token", response.data.token)
            if (response.data.role == "admin") {
               navigate("/admin/")
            }
            else {
                navigate("/")
            }
            
        } catch (e) {
            toast.error(e.response.data.message)
            
        }
       
    }

    return (
<div className="w-full h-screen bg-[url('/login2.jpg')] bg-center bg-cover flex items-center justify-center px-4">
    <div className="w-[65%] h-full hidden lg:block">
        {/* Optional left side panel (can be used for image overlay/text) */}
    </div>

    <div className="w-full lg:w-[50%] h-full flex justify-center items-center">
        <div className="w-[90%] max-w-[400px] h-[60%] max-h-[800px] backdrop-blur-md bg-white/30 rounded-[30px] shadow-2xl flex flex-col justify-center items-center px-6 py-10 text-md">
            <h6 className="text-3xl font-bold text-purple-900 mb-10">Login</h6>

            <input
                placeholder="Enter Your Email"
                onChange={(e) => setEmail(e.target.value)}
                value={Email}
                className="w-full max-w-[300px] h-[50px] px-5 border border-purple-400 text-purple-900 placeholder-purple-700 rounded-[30px] shadow-lg my-5 bg-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600 transition duration-300"
            />

            <input
                placeholder="Enter Your Password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                className="w-full max-w-[300px] h-[50px] px-5 border border-purple-400 text-purple-900 placeholder-purple-700 rounded-[30px] shadow-lg mb-6 bg-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-600 transition duration-300"
            />

            <button
                onClick={handleLogin}
                className="w-full max-w-[300px] h-[50px] bg-gradient-to-r from-purple-400 to-purple-600 text-white font-semibold rounded-[30px] shadow-xl hover:scale-105 transition-transform duration-300"
            >
                Login
            </button>
        </div>
    </div>
</div>

    )
}