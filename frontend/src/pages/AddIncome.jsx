import React, { useState } from 'react';
import { postTransaction } from '../api';
import { useNavigate } from 'react-router-dom';
export default function AddIncome(){
  const [amount,setAmount]=useState('');
  const [source,setSource]=useState('salary');
  const [note,setNote]=useState('');
  const [err,setErr]=useState('');
  const navigate = useNavigate();
  async function submit(){
    try {
      const r = await postTransaction({ type: 'income', amount: Number(amount), category: source, note });
      navigate('/');
    } catch (e) {
      setErr(e.response?.data?.error || e.message);
    }
  }
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Add Income</h3>
        <div className="mt-3 space-y-2">
          <input value={amount} onChange={e=>setAmount(e.target.value)} className="w-full p-2 border rounded" placeholder="Amount"/>
          <input value={source} onChange={e=>setSource(e.target.value)} className="w-full p-2 border rounded" placeholder="Source"/>
          <input value={note} onChange={e=>setNote(e.target.value)} className="w-full p-2 border rounded" placeholder="Note"/>
          {err && <div className="text-red-500">{err}</div>}
          <button onClick={submit} className="w-full py-2 bg-success text-white rounded">Add Income</button>
        </div>
      </div>
    </div>
  );
}
