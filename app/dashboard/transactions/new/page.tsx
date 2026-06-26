'use client';

import { useEffect, useState } from 'react';

export default function NewTransactionPage() {
  const [recipientId, setRecipientId] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [paidBySender, setPaidBySender] = useState(true);
  const [message, setMessage] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');

    const response = await fetch('/api/transactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipientId, amount: Number(amount), description, paidBySender }),
    });

    if (response.ok) {
      setMessage('Transaction logged. Waiting for confirmation.');
      setAmount('');
      setDescription('');
    } else {
      const data = await response.json();
      setMessage(data.error || 'Unable to create transaction');
    }
  }

  return (
    <main className="rounded-3xl border border-slate-200 bg-white p-10 shadow-soft">
      <h1 className="text-3xl font-semibold">Log a transaction</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Recipient user ID</span>
          <input
            value={recipientId}
            onChange={(event) => setRecipientId(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
            required
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Amount</span>
          <input
            value={amount}
            type="number"
            min="0"
            step="0.01"
            onChange={(event) => setAmount(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
            placeholder="0.00"
            required
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Description</span>
          <input
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
            placeholder="What was purchased?"
            required
          />
        </label>
        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={paidBySender}
            onChange={(event) => setPaidBySender(event.target.checked)}
          />
          I paid and the recipient owes me
        </label>
        <button className="w-full rounded-full bg-slate-900 px-6 py-3 text-white" type="submit">
          Create transaction
        </button>
      </form>
      {message ? <p className="mt-4 text-sm text-slate-600">{message}</p> : null}
    </main>
  );
}
