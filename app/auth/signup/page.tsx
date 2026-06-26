'use client';

import { useState } from 'react';

export default function SignupPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');

    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, pin }),
    });

    if (response.ok) {
      setMessage('Account created. You are now signed in.');
      window.location.href = '/dashboard';
    } else {
      const data = await response.json();
      setMessage(data.error || 'Unable to create account');
    }
  }

  return (
    <main className="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft">
      <h1 className="text-3xl font-semibold">Create your account</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Username</span>
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
            placeholder="yourusername"
            required
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Email</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
            placeholder="you@example.com"
            required
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">6-digit PIN</span>
          <input
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            type="password"
            inputMode="numeric"
            pattern="\d{6}"
            maxLength={6}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
            placeholder="123456"
            required
          />
        </label>
        <button className="w-full rounded-full bg-slate-900 px-6 py-3 text-white" type="submit">
          Create account
        </button>
      </form>
      {message ? <p className="mt-4 text-sm text-red-600">{message}</p> : null}
    </main>
  );
}
