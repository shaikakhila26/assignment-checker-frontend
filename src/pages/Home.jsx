import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import hero from "../assets/ai-education.jpg"

import {
FaGraduationCap,
FaBook,
FaBrain,
FaShieldAlt,
FaGlobe,
FaUsers
} from "react-icons/fa"

export default function Home(){

return(

<div className="min-h-screen font-sans bg-gradient-to-br from-[#f7f9fc] via-[#eef3ff] to-[#f9fbff] relative overflow-hidden">

{/* BACKGROUND BLOBS */}

<div className="absolute w-[500px] h-[500px] bg-blue-200 rounded-full blur-[120px] opacity-30 -top-20 -left-20"></div>
<div className="absolute w-[500px] h-[500px] bg-cyan-200 rounded-full blur-[120px] opacity-30 bottom-0 right-0"></div>


{/* NAVBAR */}

<nav className="flex justify-between items-center px-16 py-6 sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b">

<h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 text-transparent bg-clip-text">
Gradient
</h1>

<div className="flex gap-6 items-center">

<Link
to="/login"
className="text-gray-700 font-medium hover:text-blue-600 transition"
>
Login
</Link>

<Link
to="/signup"
className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2 rounded-lg shadow hover:scale-105 transition"
>
Sign up
</Link>

</div>

</nav>



{/* HERO */}

<section className="max-w-7xl mx-auto px-10 py-24 grid md:grid-cols-2 items-center gap-16">

<div>

<span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm">
AI Powered Semantic Grading
</span>

<motion.h1
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
transition={{duration:0.6}}
className="text-6xl font-bold mt-6 leading-tight"
>

Grade with  

<span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-transparent bg-clip-text">
 Precision
</span>

</motion.h1>

<p className="text-gray-600 mt-6 max-w-lg">
Gradient streamlines assignment management and evaluation
using advanced AI. Spend less time grading and more time
empowering your students.
</p>

<div className="flex gap-4 mt-8">

<Link
to="/signup"
className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow"
>
Get Started Free
</Link>

<Link
to="/login"
className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
>
Live Demo
</Link>

</div>

</div>


<div>

<motion.img
src={hero}
className="rounded-2xl shadow-2xl"
animate={{ y:[0,-12,0] }}
transition={{ duration:6, repeat:Infinity, ease:"easeInOut" }}
/>

</div>

</section>



{/* STATS */}

<section className="max-w-6xl mx-auto px-10 py-12">

<div className="grid md:grid-cols-4 gap-8">

<Stat number="2" label="Assignments Graded"/>
<Stat number="-" label="Active Institutions"/>
<Stat number="84%" label="Accuracy Rate"/>
<Stat number="15min" label="Avg Time Saved / Day"/>

</div>

</section>



{/* CHOOSE EXPERIENCE */}

<section className="max-w-6xl mx-auto px-10 py-20 text-center">

<h2 className="text-3xl font-bold">
Choose Your Experience
</h2>

<p className="text-gray-500 mt-3">
Whether you are delivering education or receiving it,
Gradient provides the tools you need to succeed.
</p>

<div className="grid md:grid-cols-2 gap-10 mt-12">

<RoleCard
icon={<FaGraduationCap/>}
title="I am a Teacher"
desc="Create assignments, upload model answers and evaluate student submissions instantly."
btn="Enter Teacher Portal"
link="/signup"
/>

<RoleCard
icon={<FaBook/>}
title="I am a Student"
desc="Submit assignments easily and track your grades with detailed feedback."
btn="Enter Student Portal"
link="/signup"
/>

</div>

</section>



{/* FEATURES */}

<section className="max-w-7xl mx-auto px-10 py-20 grid md:grid-cols-2 gap-16 items-center">

<div>

<h2 className="text-3xl font-bold">
Everything you need to master your classroom
</h2>

<p className="text-gray-500 mt-4">
Gradient was built by educators for educators to remove
the bottleneck of grading and provide immediate feedback.
</p>

<div className="grid grid-cols-2 gap-6 mt-10">

<Feature icon={<FaBrain/>} title="AI Powered Scoring"/>
<Feature icon={<FaShieldAlt/>} title="Encrypted Security"/>
<Feature icon={<FaGlobe/>} title="Global Accessibility"/>
<Feature icon={<FaUsers/>} title="Collaborative Feedback"/>

</div>

</div>


<div>

<img
src={hero}
className="rounded-xl shadow-xl"
/>

</div>

</section>



{/* CTA */}

<section className="py-24 text-center bg-gradient-to-r from-blue-600 to-cyan-500 text-white">

<h2 className="text-4xl font-bold">
Ready to transform your evaluation process?
</h2>

<p className="mt-4 text-blue-100">
Join thousands of educators using Gradient.
</p>

<Link
to="/signup"
className="inline-block mt-8 bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:scale-105 transition shadow-xl"
>
Get Started Now
</Link>

</section>



{/* FOOTER */}

<footer className="border-t mt-20 py-12 px-10 text-sm text-gray-500">

<div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">

<div>
<h1 className="text-blue-600 font-bold text-lg">
Gradient
</h1>
<p className="mt-3">
Next generation assignment evaluation platform.
</p>
</div>

<div>
<h3 className="font-semibold text-gray-700">Platform</h3>
<ul className="mt-3 space-y-2">
<li>Features</li>
<li>For Teachers</li>
<li>For Students</li>
</ul>
</div>

<div>
<h3 className="font-semibold text-gray-700">Resources</h3>
<ul className="mt-3 space-y-2">
<li>Documentation</li>
<li>Privacy Policy</li>
<li>Support</li>
</ul>
</div>

<div>
<h3 className="font-semibold text-gray-700">Connect</h3>
<p className="mt-3">Twitter</p>
<p>LinkedIn</p>
</div>

</div>

<p className="text-center mt-10">
© 2026 Gradient Inc. Empowering education through AI.
</p>

</footer>

</div>

)
}



function RoleCard({icon,title,desc,btn,link}){

return(

<motion.div
whileHover={{scale:1.05}}
className="bg-white rounded-2xl shadow-lg p-10 text-left border hover:shadow-2xl hover:-translate-y-2 transition"
>

<div className="text-blue-600 text-4xl mb-6">
{icon}
</div>

<h3 className="font-semibold text-lg">
{title}
</h3>

<p className="text-gray-500 text-sm mt-2">
{desc}
</p>

<Link
to={link}
className="mt-6 inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
>
{btn}
</Link>

</motion.div>

)
}



function Feature({icon,title}){

return(

<motion.div
whileHover={{scale:1.05}}
className="flex items-center gap-3"
>

<div className="text-blue-600 text-xl">
{icon}
</div>

<p className="font-medium">
{title}
</p>

</motion.div>

)
}



function Stat({number,label}){

return(

<div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">

<h3 className="text-3xl font-bold text-blue-600">
{number}
</h3>

<p className="text-gray-500 mt-2">
{label}
</p>

</div>

)
}