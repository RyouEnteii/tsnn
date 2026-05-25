// app/login/page.tsx
"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        alert('Đăng nhập thành công!');
        router.push('/dashboard');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Đã xảy ra lỗi khi kết nối.');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <form onSubmit={handleLogin} className="flex flex-col gap-4 p-8 max-w-sm w-full border rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-4">Đăng nhập</h2>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        
        <input 
          type="email" 
          placeholder="Email" 
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <input 
          type="password" 
          placeholder="Mật khẩu" 
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded transition-colors mt-2">
          Đăng nhập
        </button>
      </form>
    </div>
  );
}