"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  // Thay đổi username thành email để khớp với API login của bạn
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const router = useRouter()

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user))
        alert('Đăng nhập thành công!')
        // Chuyển hướng người dùng tới Dashboard sau khi đăng nhập thành công
        router.push("/dashboard")
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi kết nối.')
    }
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

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Hiển thị lỗi nếu đăng nhập thất bại */}
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 border rounded-full px-5 bg-input focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 border rounded-full px-5 bg-input focus:outline-none focus:ring-2 focus:ring-primary"
              required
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
              className="w-full h-12 rounded-full bg-primary hover:opacity-90 text-white text-lg font-semibold transition-opacity"
            >
              Login
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}