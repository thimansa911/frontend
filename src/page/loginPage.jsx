import { useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

function LoginPage(){

    const[email, setEmail] = useState("")
    const[password, setPassword] = useState("")
    const navigate = useNavigate()

    function handleLogin(){

        axios.put(import.meta.env.VITE_BACKEND_URL + "/api/user/login", {
            email: email,
            password: password  
        }).then(
            (response)=>{
                toast.success("Login successful")
                localStorage.setItem("token", response.data.Token)
                if(response.data.role === "admin"){
                    navigate("/admin")
                }else{
                    if(response.data.role === "user"){
                        navigate("/")
                    }
                }
            }
        ).catch(
            (error)=>{
                console.log(error)
                toast.error("Login failed")
            }
        )
    }

    return(
        <div className="w-screen h-screen flex justify-center items-center bg-red-500 p-2">
            <div className="w-full max-w-sm sm:max-w-md bg-black rounded-2xl p-4">
                <h1 className="text-red-500 font-bold text-center text-3xl sm:text-4xl p-4">Login</h1>

                <div className="flex flex-col gap-4">
                    <div className="flex flex-col">
                        <h1 className="text-red-500 text-[16px] sm:text-[18px] mb-1">Email</h1>
                        <input 
                            type="text" 
                            className="text-white p-2 border-white border-2 w-full rounded"
                            onChange={(e)=>{ setEmail(e.target.value) }}
                        />
                    </div>

                    <div className="flex flex-col">
                        <h1 className="text-red-500 text-[16px] sm:text-[18px] mb-1">Password</h1>
                        <input 
                            type="password" 
                            className="text-white p-2 border-white border-2 w-full rounded"
                            onChange={(e)=>{ setPassword(e.target.value) }}
                        />
                    </div>
                </div>
                
                <div className="flex items-center justify-center mt-6">
                    <button 
                        className="bg-blue-400 p-3 h-14 w-40 sm:w-44 rounded-full text-[16px] sm:text-[18px] cursor-pointer active:translate-y-1"
                        onClick={handleLogin}
                    >
                        Login
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LoginPage
