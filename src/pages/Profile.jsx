import { useState } from "react"
import API from "../services/api"
import toast from "react-hot-toast"

export default function Profile(){

const userId = localStorage.getItem("user_id")
const name = localStorage.getItem("name") || "User"

const [avatar,setAvatar] = useState(null)
const [preview,setPreview] = useState(null)

const [oldPassword,setOldPassword] = useState("")
const [newPassword,setNewPassword] = useState("")

const [phone,setPhone] = useState("")
const [gender,setGender] = useState("")

/* UPLOAD IMAGE */

const handleFileChange = (e)=>{
const file = e.target.files[0]
if(!file) return

setAvatar(file)
setPreview(URL.createObjectURL(file))
}

const uploadAvatar = async ()=>{

if(!avatar){
toast.error("Select image first")
return
}

try{

const formData = new FormData()
formData.append("file",avatar)

const res = await API.post(`/profile/upload/${userId}`,formData,{
headers:{ "Content-Type":"multipart/form-data" }
})

toast.success("Profile updated")

localStorage.setItem("avatar",res.data.avatar_url)

}catch(err){
toast.error("Upload failed")
}

}

/* CHANGE PASSWORD */

const changePassword = async ()=>{

if(!oldPassword || !newPassword){
toast.error("Fill all fields")
return
}

try{

const res = await API.post(`/profile/change-password/${userId}`,{
old_password: oldPassword,
new_password: newPassword
})

if(res.data.error){
toast.error(res.data.error)
return
}

toast.success("Password updated")

setOldPassword("")
setNewPassword("")

}catch{
toast.error("Failed to update password")
}

}

return(

<div className="min-h-screen bg-[#F8F3ED] p-10">

<div className="max-w-5xl mx-auto">

<h1 className="text-3xl font-bold text-[#4A3B4E] mb-8">
Profile Settings
</h1>

<div className="grid grid-cols-3 gap-8">

{/* LEFT SIDE */}

<div className="col-span-1 bg-[#E8E2EC] p-6 rounded-2xl shadow-sm">

<div className="flex flex-col items-center">

{/* AVATAR */}

<div className="w-24 h-24 rounded-full bg-[#B197BC] flex items-center justify-center text-white text-3xl font-bold overflow-hidden">

{preview ? (
<img src={preview} className="w-full h-full object-cover"/>
) : (
name.charAt(0).toUpperCase()
)}

</div>

<p className="mt-4 font-semibold text-[#4A3B4E]">
{name}
</p>

<input
type="file"
onChange={handleFileChange}
className="mt-4 text-sm"
/>

<button
onClick={uploadAvatar}
className="mt-3 bg-[#B197BC] text-white px-4 py-2 rounded-lg"
>
Upload Photo
</button>

</div>

</div>


{/* RIGHT SIDE */}

<div className="col-span-2 space-y-6">

{/* PROFILE INFO */}

<div className="bg-[#E8E2EC] p-6 rounded-2xl shadow-sm">

<h2 className="text-lg font-semibold text-[#4A3B4E] mb-4">
Personal Info
</h2>

<div className="grid grid-cols-2 gap-4">

<input
placeholder="Phone"
value={phone}
onChange={e=>setPhone(e.target.value)}
className="border p-2 rounded"
/>

<select
value={gender}
onChange={e=>setGender(e.target.value)}
className="border p-2 rounded"
>
<option value="">Select Gender</option>
<option>Male</option>
<option>Female</option>
<option>Other</option>
</select>

</div>

<button className="mt-4 bg-[#9CAF9E] text-white px-4 py-2 rounded-lg">
Save Changes
</button>

</div>


{/* PASSWORD */}

<div className="bg-[#E8E2EC] p-6 rounded-2xl shadow-sm">

<h2 className="text-lg font-semibold text-[#4A3B4E] mb-4">
Change Password
</h2>

<input
type="password"
placeholder="Old Password"
value={oldPassword}
onChange={e=>setOldPassword(e.target.value)}
className="border p-2 rounded w-full mb-3"
/>

<input
type="password"
placeholder="New Password"
value={newPassword}
onChange={e=>setNewPassword(e.target.value)}
className="border p-2 rounded w-full mb-3"
/>

<button
onClick={changePassword}
className="bg-[#B197BC] text-white px-4 py-2 rounded-lg"
>
Update Password
</button>

</div>


{/* ACCOUNT STATS */}

<div className="bg-[#E8E2EC] p-6 rounded-2xl shadow-sm">

<h2 className="text-lg font-semibold text-[#4A3B4E] mb-4">
Account Overview
</h2>

<div className="flex justify-between">

<div>
<p className="text-sm text-gray-500">Role</p>
<p className="font-semibold text-[#4A3B4E]">
{localStorage.getItem("role")}
</p>
</div>

<div>
<p className="text-sm text-gray-500">Status</p>
<p className="text-[#D4AF37] font-semibold">
Active
</p>
</div>

</div>

</div>

</div>

</div>

</div>

</div>

)
}