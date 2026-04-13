import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import API from "../services/api"
import toast from "react-hot-toast"

import {
FaEnvelope,
FaLock,
FaGraduationCap,
FaChalkboardTeacher
} from "react-icons/fa"

export default function Login(){

const navigate = useNavigate()

const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const [role,setRole]=useState("student")
const [remember,setRemember]=useState(false)

const login = async () => {

try{

const res = await API.post("/auth/login",{email,password,role})

localStorage.setItem("token",res.data.token)
localStorage.setItem("role",res.data.role)
localStorage.setItem("user_id",res.data.user_id) 
localStorage.setItem("name",res.data.name)   

toast.success("Login successful!")

setTimeout(()=>{

if(res.data.role==="teacher"){
navigate("/teacher")
}else{
navigate("/student")
}

},1200)

}catch(err){

toast.error(err.response?.data?.detail || "Login failed")

}

}

return(

<div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-[#eef2f7] to-[#dbeafe]">

{/* LOGO */}

<h1 className="text-2xl font-bold text-blue-600 mb-6">
Gradient
</h1>


{/* CARD */}

<div className="bg-white w-[420px] p-8 rounded-xl shadow-lg">

<h2 className="text-xl font-semibold text-center">
Welcome Back
</h2>

<p className="text-gray-500 text-sm text-center mb-6">
Select your role and sign in to your dashboard
</p>


{/* ROLE SELECTOR */}

<div className="flex mb-6 border rounded-lg overflow-hidden">

<button
onClick={()=>setRole("student")}
className={`flex-1 py-2 text-sm font-medium flex items-center justify-center gap-2
${role==="student" ? "bg-blue-500 text-white":"bg-gray-100 text-gray-600"}
`}
>
<FaGraduationCap/>
Student
</button>

<button
onClick={()=>setRole("teacher")}
className={`flex-1 py-2 text-sm font-medium flex items-center justify-center gap-2
${role==="teacher" ? "bg-blue-500 text-white":"bg-gray-100 text-gray-600"}
`}
>
<FaChalkboardTeacher/>
Teacher
</button>

</div>


{/* EMAIL */}

<label className="text-sm font-medium">
Email Address
</label>

<div className="flex items-center border rounded-lg px-3 py-2 mb-4">

<FaEnvelope className="text-gray-400 mr-2"/>

<input
type="email"
placeholder="me@example.com"
className="w-full outline-none"
onChange={e=>setEmail(e.target.value)}
/>

</div>


{/* PASSWORD */}

<label className="text-sm font-medium">
Password
</label>

<div className="flex items-center border rounded-lg px-3 py-2 mb-2">

<FaLock className="text-gray-400 mr-2"/>

<input
type="password"
placeholder="••••••••"
className="w-full outline-none"
onChange={e=>setPassword(e.target.value)}
/>

</div>


{/* OPTIONS */}

<div className="flex justify-between items-center text-sm text-gray-600 mb-4">

<label className="flex items-center gap-2">

<input
type="checkbox"
checked={remember}
onChange={()=>setRemember(!remember)}
/>

Remember me for 30 days

</label>

<span className="text-blue-500 cursor-pointer">
Forgot password?
</span>

</div>


{/* BUTTON */}

<button
onClick={login}
className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium transition"
>

Sign in as {role === "student" ? "Student" : "Teacher"} →

</button>





{/* SIGNUP LINK */}

<p className="text-center text-gray-500 text-sm mt-4">

Don't have an account?

<Link
to="/signup"
className="text-blue-500 ml-1"
>
Sign up
</Link>

</p>

</div>




</div>

)
}