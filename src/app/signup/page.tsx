"use client"
import Link from "next/link";
import React from "react";
import {useRouter} from "next/navigation";
import {Axios} from "axios";

export default function SignupPage() {
    const [user,setUser] = React.useState({
        username:"",
        email:"",
        password:""
    })
    const onSignup = async()=>{

    }
return (
    
  <div className="flex flex-col max-w-sm mx-auto p-6">
  <h1 className="text-2xl font-bold mb-4">Signup</h1>
  <hr className="mb-4" />

  {/* Username */}
  <label htmlFor="username" className="mb-2 font-medium">
    Username
  </label>
  <input
    id="username"
    type="text"
    value={user.username}
    onChange={(e) => setUser({ ...user, username: e.target.value })}
    className="p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-gray-600"
  />

  {/* Email */}
  <label htmlFor="email" className="mb-2 font-medium">
    Email
  </label>
  <input
    id="email"
    type="email"
    value={user.email}
    onChange={(e) => setUser({ ...user, email: e.target.value })}
    className="p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-gray-600"
  />

  {/* Password */}
  <label htmlFor="password" className="mb-2 font-medium">
    Password
  </label>
  <input
    id="password"
    type="password"
    value={user.password}
    onChange={(e) => setUser({ ...user, password: e.target.value })}
    className="p-3 border border-gray-300 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-gray-600"
  />
<button 
onClick={onSignup}
className = "p-2 border white bg-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-600 text-white"> 
    Signup Here
</button>
<Link href="/login" > visit login Page </Link>
</div>
)
}