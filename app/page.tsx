"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const router = useRouter()

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    console.log({
      username,
      password,
    })

    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4">

      <div className="w-full max-w-[900px] bg-card rounded-3xl shadow-xl overflow-hidden flex border">

        {/* LEFT */}
        <div className="w-[40%] bg-primary flex items-center justify-center p-8">
          <div className="bg-white/20 rounded-2xl p-6">
            <img
              src="/img/pic1.png"
              alt="Logo"
              className="w-52 h-52 object-contain"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-[60%] p-12 flex flex-col justify-center">

          <h1 className="text-4xl font-bold text-primary text-center mb-10">
            Student Management System
          </h1>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full h-12 border rounded-full px-5 bg-input"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 border rounded-full px-5 bg-input"
            />

            <div className="text-right">
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-primary"
              >
                Quên mật khẩu?
              </a>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-full bg-primary hover:opacity-90 text-white text-lg font-semibold"
            >
              Login
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}