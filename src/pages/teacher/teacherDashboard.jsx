// TeacherDashboard.jsx (FINAL UI + ALL FEATURES INTACT)

import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../../services/api"
import toast from "react-hot-toast"

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer
} from "recharts"

import {
FaBook,
FaClipboardCheck,
FaUsers,
FaChartLine,
FaPlus
} from "react-icons/fa"

import NotificationBell from "../../components/NotificationBell"

export default function TeacherDashboard(){

const navigate = useNavigate()

const [tab,setTab] = useState("submissions")

const [assignments,setAssignments] = useState([])
const [submissions,setSubmissions] = useState([])
const [selectedAssignment,setSelectedAssignment] = useState(null)
const [selectedSubmission,setSelectedSubmission] = useState(null)

const [title,setTitle] = useState("")
const [question,setQuestion] = useState("")
const [maxMarks,setMaxMarks] = useState("")
const [modelAnswer,setModelAnswer] = useState("")

const [search,setSearch] = useState("")

const teacherId = localStorage.getItem("user_id")

const [classrooms,setClassrooms] = useState([])
const [className,setClassName] = useState("")
const [subject,setSubject] = useState("")
const [selectedClassroom, setSelectedClassroom] = useState("")
const [deadline,setDeadline] = useState("")
const [releaseTime, setReleaseTime] = useState("")
const [plagiarismResults, setPlagiarismResults] = useState([])
const [checkingPlagiarism, setCheckingPlagiarism] = useState(false)

useEffect(()=>{
fetchClassrooms()
fetchAssignments()
},[])

/* CLASSROOMS */

const createClassroom = async ()=>{
if(!className || !subject){
toast.error("Fill all fields")
return
}

const res = await API.post("/classrooms/create",{
name: className,
subject,
teacher_id: teacherId
})

toast.success(`Class created! Code: ${res.data.code}`)
fetchClassrooms()
}

const fetchClassrooms = async ()=>{
const res = await API.get(`/classrooms/teacher/${teacherId}`)
setClassrooms(res.data)
}

const loadAssignmentsByClassroom = async (classroomId)=>{
try{
const res = await API.get(`/assignments/classroom/${classroomId}`)
setAssignments(res.data)
setSelectedClassroom(classroomId)
}catch{
toast.error("Failed to load assignments")
}
}

/* ASSIGNMENTS */

const fetchAssignments = async ()=>{
try{
const res = await API.get(`/assignments/teacher/${teacherId}`)
setAssignments(res.data)
}catch{
toast.error("Failed to load assignments")
}
}

const createAssignment = async ()=>{
if(!title || !question || !maxMarks || !modelAnswer|| !deadline){
toast.error("Fill all fields")
return
}

if(!selectedClassroom){
toast.error("Select classroom")
return
}

try{
await API.post("/assignments/create",{
title,
question,
max_marks: parseInt(maxMarks),
teacher_id: teacherId,
classroom_id: selectedClassroom,
deadline: new Date(deadline).toISOString(),
model_answer: modelAnswer
})

toast.success("Assignment created")

setTitle("")
setQuestion("")
setMaxMarks("")
setModelAnswer("")

loadAssignmentsByClassroom(selectedClassroom)

}catch{
toast.error("Failed to create assignment")
}
}

/* RESULTS */

const fetchResults = async (assignmentId)=>{
if(!assignmentId){
toast.error("Invalid assignment")
return
}

try{
setSelectedAssignment(assignmentId)

const res = await API.get(`/results/assignment/${assignmentId}`)
setSubmissions(res.data)

}catch{
toast.error("Failed to load results")
}
}

/* EVALUATION */

const runEvaluation = async ()=>{
if(!selectedAssignment){
toast.error("Select assignment first")
return
}

try{
await API.post(`/evaluation/${selectedAssignment}`)
toast.success("Evaluation done")
fetchResults(selectedAssignment)
}catch{
toast.error("Evaluation failed")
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

/* FILTER */

const filteredSubmissions = submissions.filter(s =>
(s.submission?.student_id || "")
.toLowerCase()
.includes(search.toLowerCase())
)

/* CHART */

const chartData = [
{range:"0-20",count:2},
{range:"21-40",count:4},
{range:"41-60",count:8},
{range:"61-80",count:14},
{range:"81-100",count:7}
]

const releaseSingle = async (submissionId) => {
  await API.post(`/results/release/submission/${submissionId}`)
  toast.success("Released")
  fetchResults(selectedAssignment)
}

const revokeResult = async (submissionId) => {
  await API.post(`/results/revoke/${submissionId}`)
  toast.success("Revoked")
  fetchResults(selectedAssignment)
}

const scheduleRelease = async (assignmentId) => {
  if (!assignmentId) {
    toast.error("Select assignment first")
    return
  }

  if (!releaseTime) {
    toast.error("Select date & time")
    return
  }

  try {
    await API.post(`/results/schedule/${assignmentId}`, {
      release_at: new Date(releaseTime).toISOString()
    })

    toast.success("Results scheduled ⏰")
  } catch {
    toast.error("Scheduling failed")
  }
}

const checkPlagiarism = async () => {

  if (!selectedAssignment) {
    toast.error("Select assignment first")
    return
  }

  if (submissions.length < 2) {
    toast.error("Need at least 2 submissions")
    return
  }

  try {
    setCheckingPlagiarism(true)

    const payload = {
      assignment_id: selectedAssignment,
      question: assignments.find(a => a.id === selectedAssignment)?.question,
      student_answers: submissions.map(s => ({
        student_id: s.submission.student_id,
        answer: s.submission.answer_text
      }))
    }

    const res = await API.post("/plagiarism/check", payload)

    setPlagiarismResults(res.data.results)

    toast.success("Plagiarism checked")

  } catch {
    toast.error("Failed to check plagiarism")
  } finally {
    setCheckingPlagiarism(false)
  }
}

return(

<div className="flex min-h-screen bg-[#F8F3ED]">

{/* SIDEBAR */}
<div className="w-64 bg-[#E8E2EC] flex flex-col">

<div className="p-6 text-[#4A3B4E] font-bold text-xl">
Gradient
</div>

<nav className="flex-1 px-4 space-y-2">

<button
onClick={()=>setTab("submissions")}
className="w-full text-left px-4 py-2 bg-[#B197BC] text-white rounded-lg">
Dashboard
</button>

<button
onClick={()=>setTab("upload")}
className="w-full px-4 py-2 hover:bg-[#d8cbe0] rounded-lg text-left">
Assignments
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
Teacher Dashboard
</h1>
<p className="text-[#6b5b70]">
Manage classrooms and evaluate students
</p>
</div>

<div className="flex items-center gap-4">
<NotificationBell />
<ProfileAvatar/>
</div>

</div>

{/* STATS */}
<div className="grid grid-cols-4 gap-6 mb-8">

<StatCard icon={<FaBook/>} title="Assignments" value={assignments.length}/>
<StatCard icon={<FaClipboardCheck/>} title="Submissions" value={submissions.length}/>
<StatCard icon={<FaUsers/>} title="Students" value="—"/>
<StatCard icon={<FaChartLine/>} title="Avg Score" value="—"/>

</div>

{/* CREATE CLASS */}
<div className="bg-[#E8E2EC] p-6 rounded-2xl mb-6">

<h2 className="font-semibold mb-3 text-[#4A3B4E]">Create Classroom</h2>

<div className="flex gap-3">

<input
placeholder="Class name"
value={className}
onChange={e=>setClassName(e.target.value)}
className="border p-2 rounded w-full"
/>

<input
placeholder="Subject"
value={subject}
onChange={e=>setSubject(e.target.value)}
className="border p-2 rounded w-full"
/>

<button
onClick={createClassroom}
className="bg-[#B197BC] text-white px-4 rounded-lg flex items-center gap-2">
<FaPlus/> Create
</button>

</div>

</div>

{/* CLASSROOMS */}
<div className="grid grid-cols-3 gap-4 mb-6">

{classrooms.map(c=>(
<div
key={c.id}
onClick={()=>loadAssignmentsByClassroom(c.id)}
className={`p-4 rounded-xl cursor-pointer ${
selectedClassroom===c.id
? "bg-[#B197BC] text-white"
: "bg-[#E8E2EC] hover:bg-[#d8cbe0]"
}`}>
<h3>{c.name}</h3>
<p>{c.subject}</p>
<p className="text-sm">Code: {c.code}</p>
</div>
))}

</div>

{/* CREATE ASSIGNMENT */}
{tab==="upload" && (

<div className="bg-[#E8E2EC] p-6 rounded-2xl max-w-xl">

<select
className="border w-full p-2 mb-3 rounded"
onChange={e=>setSelectedClassroom(e.target.value)}
>
<option>Select classroom</option>
{classrooms.map(c=>(
<option key={c.id} value={c.id}>{c.name}</option>
))}
</select>

<input placeholder="Title" className="border w-full p-2 mb-2"
value={title} onChange={e=>setTitle(e.target.value)}/>

<textarea placeholder="Question" className="border w-full p-2 mb-2"
value={question} onChange={e=>setQuestion(e.target.value)}/>

<input type="number" placeholder="Marks" className="border w-full p-2 mb-2"
value={maxMarks} onChange={e=>setMaxMarks(e.target.value)}/>

<input type="datetime-local" placeholder="Deadline" className="border w-full p-2 mb-4 rounded"
value={deadline} onChange={e=>setDeadline(e.target.value)}/>

<textarea placeholder="Model Answer" className="border w-full p-2 mb-2"
value={modelAnswer} onChange={e=>setModelAnswer(e.target.value)}/>

<button onClick={createAssignment}
className="bg-[#B197BC] text-white px-4 py-2 rounded-lg">
Create Assignment
</button>

</div>
)}

{/* SUBMISSIONS */}
{tab==="submissions" && (

<>
<div className="bg-[#E8E2EC] p-6 rounded-2xl mb-6">

<div className="flex gap-3 flex-wrap">

{assignments.map(a=>(
<button
key={a.id}
onClick={()=>fetchResults(a.id)}
className="bg-[#B197BC] text-white px-4 py-2 rounded-lg">
{a.title}
</button>
))}

</div>

</div>

<div className="grid grid-cols-3 gap-6">

<div className="col-span-2 bg-[#E8E2EC] p-6 rounded-2xl">

<div className="flex items-center gap-3 mb-4 flex-wrap">

<input
  placeholder="Search students..."
  className="border p-2 rounded"
  onChange={e => setSearch(e.target.value)}
/>

<button
  onClick={runEvaluation}
  className="bg-[#B197BC] text-white px-4 py-2 rounded"
>
Run AI Evaluation
</button>

{/* ⏰ Schedule Release */}
<input
  type="datetime-local"
  className="border p-2 rounded"
  onChange={(e) => setReleaseTime(e.target.value)}
/>

<button
  onClick={() => scheduleRelease(selectedAssignment)}
  className="bg-[#9CAF9E] text-white px-4 py-2 rounded"
>
Schedule Release
</button>

<button
  onClick={checkPlagiarism}
  className="bg-[#D4AF37] text-white px-4 py-2 rounded"
>
  Check Plagiarism
</button>

</div>

<div className="overflow-x-auto rounded-xl">

<table className="w-full text-sm border-separate border-spacing-y-2">

{/* HEADER */}
<thead>
<tr className="text-left text-[#4A3B4E] text-xs uppercase tracking-wide">

<th className="px-4 py-2">Submission ID</th>
<th className="px-4 py-2">Student</th>
<th className="px-4 py-2">Status</th>
<th className="px-4 py-2">Prediction</th>
<th className="px-4 py-2">Confidence</th>
<th className="px-4 py-2">Score</th>
<th className="px-4 py-2">Feedback</th>

</tr>
</thead>

{/* BODY */}
<tbody>

{filteredSubmissions.map(s => {

const sub = s.submission || {}
const res = s.result || {}

return (
<tr
key={sub.id}
onClick={()=>setSelectedSubmission(sub.id)}
className="bg-white shadow-sm hover:shadow-md transition rounded-xl cursor-pointer"
>

<td className="px-4 py-3 font-medium text-[#4A3B4E]">
{sub.id?.slice(0,6) || "—"}
</td>

<td className="px-4 py-3 text-gray-600">
{sub.student_id?.slice(0,6) || "—"}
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
{res.prob_correct ? `${(res.prob_correct * 100).toFixed(1)}%` : "—"}
</td>

<td className="px-4 py-3 font-semibold text-[#B197BC]">
{res.score ?? "—"}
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

{plagiarismResults.length > 0 && (

<div className="bg-[#E8E2EC] p-6 rounded-2xl mt-6">

<h2 className="font-semibold mb-4 text-[#4A3B4E]">
Plagiarism Report
</h2>

<div className="space-y-3">

{plagiarismResults.map((p, index) => (

<div
key={index}
className={`p-4 rounded-xl flex justify-between items-center ${
p.label.includes("high")
? "bg-red-100"
: p.label.includes("suspicious")
? "bg-yellow-100"
: "bg-green-100"
}`}
>

<div>
<p className="font-medium">
{p.student_1.slice(0,6)} ↔ {p.student_2.slice(0,6)}
</p>
<p className="text-sm text-gray-600">
{p.label.replaceAll("_", " ")}
</p>
</div>

<div className="text-lg font-semibold">
{p.score}%
</div>

</div>

))}

</div>

</div>

)}

{/* VIEW */}
{selectedSubmission && (

<div className="bg-[#E8E2EC] p-6 rounded-2xl">

<textarea
className="border w-full p-3 rounded"
rows={8}
value={
submissions.find(s=>s.submission?.id===selectedSubmission)
?.submission?.answer_text || ""
}
readOnly
/>

</div>

)}

{/* CHART */}
<div className="bg-[#E8E2EC] p-6 rounded-2xl">

<ResponsiveContainer width="100%" height={250}>
<BarChart data={chartData}>
<XAxis dataKey="range"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="count" fill="#B197BC"/>
</BarChart>
</ResponsiveContainer>

</div>

</div>
</>
)}

</div>
</div>
)
}

/* COMPONENTS */

function StatCard({icon,title,value}){
return(
<div className="bg-[#E8E2EC] p-5 rounded-2xl flex gap-4">
<div className="text-[#B197BC]">{icon}</div>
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
<div onClick={()=>window.location="/profile"} className="flex gap-3 cursor-pointer">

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