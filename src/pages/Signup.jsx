import { useState } from "react"
import { Link ,useNavigate} from "react-router-dom"
import API from "../services/api"
import { FaUser, FaEnvelope, FaLock, FaGraduationCap, FaChalkboardTeacher } from "react-icons/fa"
import  toast from "react-hot-toast"

export default function Signup(){

const navigate = useNavigate()

const [name,setName]=useState("")
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const [role,setRole]=useState("student")
const [agree,setAgree]=useState(false)

const signup = async () => {

if(!agree){
toast.error("You must agree to Terms and Conditions")
return
}

try {

await API.post("/auth/signup",{
name,
email,
password,
role
})

toast.success("Account created successfully!")

setTimeout(()=>{    
    navigate("/login")
},1500)
}catch(err){
    const message = err.response?.data?.detail
    if (message=== "email already registered"){
    toast.error("Account with this email already exists.Redirecting to login...")
    setTimeout(()=>{
        navigate("/login")
    },2000)
}else{
toast.error(message || "Signup failed , please try again")
}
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
Create your account
</h2>

<p className="text-gray-500 text-sm text-center mb-6">
Enter your details below to get started with Gradient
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


{/* NAME */}

<label className="text-sm font-medium">
Full Name *
</label>

<div className="flex items-center border rounded-lg px-3 py-2 mb-4">

<FaUser className="text-gray-400 mr-2"/>

<input
type="text"
placeholder="John Doe"
className="w-full outline-none"
onChange={e=>setName(e.target.value)}
/>

</div>


{/* EMAIL */}

<label className="text-sm font-medium">
Email Address *
</label>

<div className="flex items-center border rounded-lg px-3 py-2 mb-4">

<FaEnvelope className="text-gray-400 mr-2"/>

<input
type="email"
placeholder="name@example.com"
className="w-full outline-none"
onChange={e=>setEmail(e.target.value)}
/>

</div>


{/* PASSWORD */}

<label className="text-sm font-medium">
Password *
</label>

<div className="flex items-center border rounded-lg px-3 py-2 mb-4">

<FaLock className="text-gray-400 mr-2"/>

<input
type="password"
placeholder="••••••••"
className="w-full outline-none"
onChange={e=>setPassword(e.target.value)}
/>

</div>


{/* TERMS */}

<div className="flex items-center mb-4 text-sm text-gray-600">

<input
type="checkbox"
className="mr-2"
onChange={()=>setAgree(!agree)}
/>

<span>
By creating an account, you agree to our
<span className="text-blue-500 ml-1">Terms of Service</span>
and
<span className="text-blue-500 ml-1">Privacy Policy</span>
</span>

</div>


{/* BUTTON */}

<button
onClick={signup}
className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium transition"
>

Sign up as {role === "student" ? "Student" : "Teacher"} →

</button>


{/* LOGIN LINK */}

<p className="text-center text-gray-500 text-sm mt-4">

Already have an account?

<Link
to="/login"
className="text-blue-500 ml-1"
>
Log in
</Link>

</p>

</div>




</div>

)
}