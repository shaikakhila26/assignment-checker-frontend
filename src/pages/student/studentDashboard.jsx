// StudentDashboard.jsx (UPDATED UI — NO LOGIC CHANGES)

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../../services/api"
import toast from "react-hot-toast"

import {
FaClipboardList,
FaCheckCircle,
FaUpload,
FaUsers
} from "react-icons/fa"

import NotificationBell from "../../components/NotificationBell"

export default function StudentDashboard(){

const navigate = useNavigate()
const studentId = localStorage.getItem("user_id")

const [classrooms,setClassrooms] = useState([])
const [joinCode,setJoinCode] = useState("")
const [selectedClassroom,setSelectedClassroom] = useState("")

const [assignments,setAssignments] = useState([])
const [selectedAssignment,setSelectedAssignment] = useState(null)

const [answer,setAnswer] = useState("")
const [submissions,setSubmissions] = useState([])
const [loaded,setLoaded] = useState(false)

useEffect(()=>{
if(!loaded){
fetchClassrooms()
fetchMySubmissions()
setLoaded(true)
}
},[loaded])

/* CLASSROOMS */

const fetchClassrooms = async ()=>{
try{
const res = await API.get(`/classrooms/student/${studentId}`)
if (Array.isArray(res.data)) {
  setClassrooms(res.data)
} else {
  console.error("Invalid classrooms:", res.data)
  setClassrooms([])
}

if(res.data.length > 0){
loadAssignments(res.data[0].id)
}

}catch{
toast.error("Failed to load classrooms")
}
}

const joinClassroom = async ()=>{
if(!joinCode){
toast.error("Enter classroom code")
return
}

try{
await API.post("/classrooms/join",{
code: joinCode,
student_id: studentId
})

toast.success("Joined classroom!")
setJoinCode("")
fetchClassrooms()

}catch{
toast.error("Invalid classroom code")
}
}

/* ASSIGNMENTS */

const loadAssignments = async (classroomId)=>{
try{
setSelectedClassroom(classroomId)
const res = await API.get(`/assignments/classroom/${classroomId}`)
setAssignments(res.data)
}catch{
toast.error("Failed to load assignments")
}
}

const loadAssignmentDetails = async (id)=>{
try{
const res = await API.get(`/assignments/${id}`)
setSelectedAssignment(res.data)
}catch{
toast.error("Failed to load assignment")
}
}

/* SUBMISSIONS */

const fetchMySubmissions = async ()=>{
try{
const res = await API.get(`/results/student/${studentId}`)
setSubmissions(res.data)
}catch{
toast.error("Failed to load submissions")
}
}

const submitAnswer = async ()=>{
if(!selectedAssignment){
toast.error("Select assignment first")
return
}

if(!answer){
toast.error("Enter answer")
return
}

try{
const res = await API.post("/submissions/submit",{
assignment_id: selectedAssignment.id,
student_id: studentId,
answer_text: answer
})

if(res.data.error){
toast.error(res.data.error)
return
}

toast.success("Submitted successfully!")

setAnswer("")
setSelectedAssignment(null)
fetchMySubmissions()

}catch{
toast.error("Submission failed")
}
}

/* LOGOUT */

const logout = ()=>{
localStorage.clear()
toast.success("Logged out")

setTimeout(()=>{
navigate("/login")
},1000)
}

/* UI */

return(

<div className="flex min-h-screen bg-[#F8F3ED]">

{/* SIDEBAR */}
<div className="w-64 bg-[#E8E2EC] flex flex-col">

<div className="p-6 text-[#4A3B4E] font-bold text-xl">
Gradient
</div>

<nav className="flex-1 px-4 space-y-2">

<button className="w-full text-left px-4 py-2 bg-[#B197BC] text-white rounded-lg">
Dashboard
</button>

<button className="w-full px-4 py-2 hover:bg-[#d8cbe0] rounded-lg text-left">
Classrooms
</button>

<button className="w-full px-4 py-2 hover:bg-[#d8cbe0] rounded-lg text-left">
My Work
</button>

</nav>

<div className="p-4">
<button onClick={logout} className="text-red-500">
Logout
</button>
</div>

</div>

{/* MAIN */}
<div className="flex-1 p-8">

{/* HEADER */}
<div className="flex justify-between items-center mb-8">

<div>
<h1 className="text-2xl font-bold text-[#4A3B4E]">
Student Dashboard
</h1>
<p className="text-[#6b5b70]">
Join classes and submit assignments
</p>
</div>

<div className="flex items-center gap-4">
<NotificationBell />
<ProfileAvatar/>
</div>

</div>

{/* STATS */}
<div className="grid grid-cols-3 gap-6 mb-8">

<StatCard icon={<FaUsers/>} title="Classrooms" value={classrooms.length}/>
<StatCard icon={<FaClipboardList/>} title="Assignments" value={assignments.length}/>
<StatCard icon={<FaCheckCircle/>} title="Submitted" value={submissions.length}/>

</div>

{/* JOIN CLASS */}
<div className="bg-[#E8E2EC] p-6 rounded-2xl shadow-sm mb-6">

<h2 className="font-semibold text-[#4A3B4E] mb-3">
Join Classroom
</h2>

<div className="flex gap-3">
<input
placeholder="Enter class code"
className="border p-2 w-full rounded"
value={joinCode}
onChange={e=>setJoinCode(e.target.value)}
/>

<button
onClick={joinClassroom}
className="bg-[#B197BC] text-white px-4 py-2 rounded-lg"
>
Join
</button>
</div>

</div>

{/* CLASSROOMS */}
<div className="grid grid-cols-3 gap-4 mb-6">

{(Array.isArray(classrooms) ? classrooms : []).map(c=> (
<div
key={c.id}
onClick={()=>loadAssignments(c.id)}
className={`p-4 rounded-xl cursor-pointer shadow-sm transition ${
selectedClassroom===c.id
? "bg-[#B197BC] text-white"
: "bg-[#E8E2EC] hover:bg-[#d8cbe0]"
}`}
>
<h3>{c.name}</h3>
<p>{c.subject}</p>
</div>
))}

</div>

{/* ASSIGNMENTS */}
<div className="bg-[#E8E2EC] p-6 rounded-2xl shadow-sm mb-6">

<h2 className="font-semibold mb-3">Assignments</h2>

<div className="flex gap-3 flex-wrap">

{assignments.map(a=>(
<button
key={a.id}
onClick={()=>loadAssignmentDetails(a.id)}
className="bg-[#B197BC] text-white px-4 py-2 rounded-lg"
>
{a.title}
</button>
))}

</div>

</div>

{/* SELECTED */}
{selectedAssignment && (

<div className="bg-[#E8E2EC] p-6 rounded-2xl shadow-sm mb-6">

<h3 className="text-lg font-semibold text-[#4A3B4E]">
{selectedAssignment.title}
</h3>

<p className="mt-2">{selectedAssignment.question}</p>

<p className="text-[#D4AF37] mt-2 font-medium">
Deadline: {new Date(selectedAssignment.deadline).toLocaleString()}
</p>

<textarea
className="border w-full p-3 mt-4 rounded"
rows={5}
value={answer}
onChange={e=>setAnswer(e.target.value)}
/>

<button
onClick={submitAnswer}
className="mt-3 bg-[#B197BC] text-white px-4 py-2 rounded-lg flex gap-2 items-center">
<FaUpload/> Submit
</button>

</div>

)}

{/* HISTORY */}
<div className="bg-[#E8E2EC] p-6 rounded-2xl shadow-sm">

<h2 className="font-semibold mb-4">My Submissions</h2>

<table className="w-full text-sm border-separate border-spacing-y-2">

{/* HEADER */}
<thead>
<tr className="text-left text-[#4A3B4E] text-xs uppercase tracking-wide">

<th className="px-4 py-2">Assignment</th>
<th className="px-4 py-2">Status</th>
<th className="px-4 py-2">Prediction</th>
<th className="px-4 py-2">Confidence</th>
<th className="px-4 py-2">Score</th>
<th className="px-4 py-2">Feedback</th>

</tr>
</thead>

{/* BODY */}
<tbody>

{submissions.map(s => {

const sub = s.submission || {}
const res = s.result || {}

return (
<tr
key={sub.id}
className="bg-white shadow-sm rounded-xl"
>

<td className="px-4 py-3 font-medium text-[#4A3B4E]">
{sub.assignment_id?.slice(0,6) || "—"}
</td>

<td className={`px-4 py-3 font-medium ${
res.score ? "text-green-600" : "text-yellow-600"
}`}>
{res.score ? "Evaluated" : "Pending"}
</td>

<td className="px-4 py-3">
{res.prediction || "—"}
</td>

<td className="px-4 py-3">
{res.prob_correct
? `${(res.prob_correct * 100).toFixed(1)}%`
: "—"}
</td>

<td className="px-4 py-3 font-semibold text-[#B197BC]">
{res ? res.score : "Not released"}
</td>

<td className="px-4 py-3 max-w-[200px] truncate text-gray-600">
{res.feedback || "—"}
</td>

</tr>
)
})}

</tbody>
</table>
</div>

</div>

</div>
)
}

/* COMPONENTS */

function StatCard({icon,title,value}){
return(
<div className="bg-[#E8E2EC] p-5 rounded-2xl shadow-sm flex gap-4">
<div className="text-[#B197BC] text-xl">{icon}</div>
<div>
<p className="text-sm text-[#6b5b70]">{title}</p>
<p className="text-xl font-semibold text-[#4A3B4E]">{value}</p>
</div>
</div>
)
}

function ProfileAvatar(){
const name = localStorage.getItem("name") || "U"
const avatar = localStorage.getItem("avatar")

return(
<div onClick={()=>window.location="/profile"} className="flex items-center gap-3 cursor-pointer">

{avatar ? (
<img src={avatar} className="w-10 h-10 rounded-full object-cover"/>
) : (
<div className="w-10 h-10 bg-[#B197BC] text-white flex items-center justify-center rounded-full">
{name.charAt(0)}
</div>
)}

<p className="text-[#4A3B4E]">{name}</p>

</div>
)
}