'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await signIn('credentials', { redirect: false, email, password });
    setLoading(false);
    if (res?.error) setError(res.error);
    else if (res?.ok) router.push('/posts');
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Ошибка регистрации');
      } else {
        setIsLogin(true);
        setEmail('');
        setPassword('');
        setName('');
        setError('Регистрация успешна! Войдите в аккаунт');
      }
    } catch (e) {
      setError('Ошибка сети');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-24 p-6 rounded shadow border">
      <div className="flex gap-4 mb-6">
        <button
          type="button"
          onClick={() => {
            setIsLogin(true);
            setError('');
          }}
          className={`flex-1 py-2 rounded font-semibold ${
            isLogin ? 'bg-blue-600 text-white' : 'bg-gray-200'
          }`}
        >
          Вход
        </button>
        <button
          type="button"
          onClick={() => {
            setIsLogin(false);
            setError('');
          }}
          className={`flex-1 py-2 rounded font-semibold ${
            !isLogin ? 'bg-blue-600 text-white' : 'bg-gray-200'
          }`}
        >
          Регистрация
        </button>
      </div>

      <form onSubmit={isLogin ? handleLogin : handleRegister} className="space-y-4">
        {!isLogin && (
          <label className="block">
            <span className="block text-sm font-medium mb-1">Имя</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required={!isLogin}
              className="w-full border px-3 py-2 rounded"
            />
          </label>
        )}
        <label className="block">
          <span className="block text-sm font-medium mb-1">Электронная почта</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </label>
        <label className="block">
          <span className="block text-sm font-medium mb-1">Пароль</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </label>
        {error && <div className={`text-sm ${error.includes('успеш') ? 'text-green-600' : 'text-red-600'}`}>{error}</div>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? '...' : isLogin ? 'Войти' : 'Зарегистрироваться'}
        </button>
      </form>

      {isLogin && (
        <div className="mt-4 pt-4 border-t text-center text-sm">
          <p>или войдите через</p>
          <button
            onClick={() => signIn('github')}
            className="mt-2 w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-900"
          >
            GitHub
          </button>
        </div>
      )}
    </div>
  );
}
