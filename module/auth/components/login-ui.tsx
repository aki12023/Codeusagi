"use client"

import { signIn } from "@/lib/auth-client"
import { FaGithub } from "react-icons/fa"
import { useState } from "react"
import React from "react"

const LoginUI = () => {
  const [isLoading, setIsLoading] = useState(false)

  const handleGithubLogin = async () => {
    setIsLoading(true)
    try {
      await signIn.social({
        provider: "github",
        callbackURL: "/dashboard",
      })
    } catch (error) {
      console.error("Login error ", error)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      
      {/* LEFT SIDE */}
      <div className="w-1/2 flex flex-col justify-center px-20">
        <div className="mb-10 flex items-center gap-2">
          <div className="w-3 h-3 bg-white rounded-full"></div>
          <span className="text-lg font-semibold">CodeRabbit</span>
        </div>

        <h1 className="text-5xl font-bold leading-tight mb-6">
          Cut Code Review <br />
          Time & Bugs in Half. <br />
          Instantly.
        </h1>

        <p className="text-gray-400 max-w-md">
          Supercharge your team to ship faster with the most advanced AI code reviews.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 flex items-center justify-center">
        <div className="w-[400px]">
          <h2 className="text-3xl font-semibold mb-2">Welcome Back</h2>
          <p className="text-gray-400 mb-6">
            Login using the following providers:
          </p>

          <button
            onClick={handleGithubLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-white text-black py-3 rounded-md hover:opacity-90 transition"
          >
            <FaGithub size={18} />
            {isLoading ? "Signing in..." : "GitHub"}
          </button>

          <p className="text-sm text-gray-400 mt-6 text-center">
            New to CodeRabbit?{" "}
            <span className="text-white underline cursor-pointer">
              Sign Up
            </span>
          </p>

          <p className="text-center mt-4 text-sm underline cursor-pointer">
            Self-Hosted Services
          </p>

          <div className="border-t border-gray-800 my-6"></div>

          <div className="flex justify-center gap-4 text-xs text-gray-500">
            <span>Terms of Use</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginUI