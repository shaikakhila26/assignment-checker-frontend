import { useEffect, useState } from "react"
import API from "../services/api"
import { FaBell } from "react-icons/fa"

export default function NotificationBell(){

const userId = localStorage.getItem("user_id")

const [open,setOpen] = useState(false)
const [notifications,setNotifications] = useState([])
const unseen = (notifications || []).filter(n => !n.seen)

useEffect(()=>{
fetchNotifications()
},[])



const fetchNotifications = async () => {
  try {
    const res = await API.get(`/notifications/${userId}`)

    // ✅ FORCE ARRAY SAFETY
    if (Array.isArray(res.data)) {
      setNotifications(res.data)
    } else {
      console.error("Invalid notifications:", res.data)
      setNotifications([])
    }

  } catch (err) {
    console.error(err)
    setNotifications([])
  }
}

const unreadCount = notifications.filter(n=>!n.seen).length

const markRead = async (id)=>{
await API.post(`/notifications/read/${id}`)
fetchNotifications()
}

return(

<div className="relative">

{/* BELL */}
<div
className="relative cursor-pointer"
onClick={()=>setOpen(!open)}
>
<FaBell className="text-xl"/>

{unreadCount > 0 && (
<span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
{unreadCount}
</span>
)}

</div>

{/* DROPDOWN */}
{open && (

<div className="absolute right-0 mt-3 w-72 bg-white shadow-lg rounded-lg p-3 z-50">

<h3 className="font-semibold mb-2">Notifications</h3>

{notifications.length === 0 && (
<p className="text-gray-400 text-sm">No notifications</p>
)}

<div className="max-h-60 overflow-y-auto">

{notifications.map(n=>(
<div
key={n.id}
onClick={()=>markRead(n.id)}
className={`p-2 rounded mb-2 cursor-pointer ${
n.is_read ? "bg-gray-100" : "bg-blue-100"
}`}
>
<p className="text-sm">{n.message}</p>
</div>
))}

</div>

</div>

)}

</div>

)
}