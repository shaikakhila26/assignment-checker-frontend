import {BrowserRouter,Routes,Route} from "react-router-dom"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import TeacherDashboard from "./pages/teacher/teacherDashboard"
import StudentDashboard from "./pages/student/studentDashboard"
import Profile from "./pages/Profile"

export default function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/signup" element={<Signup/>}/>
<Route path="/teacher" element={<TeacherDashboard/>}/>
<Route path="/student" element={<StudentDashboard/>}/>
<Route path="/profile" element={<Profile/>}/>

</Routes>

</BrowserRouter>

)

}