"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });

  const onLogin = async () => {
    try {
      const response = await axios.post("/api/login", user);
      if (response.status === 200) {
        // ✅ redirect after successful login
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex flex-col max-w-sm mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <hr className="mb-4" />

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

      {/* Login button */}
      <button
        onClick={onLogin}
        className="p-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition mb-4"
      >
        Login Here
      </button>

      <Link href="/signup" className="text-blue-600 hover:underline">
        Visit Signup Page
      </Link>
    </div>
  );
}
