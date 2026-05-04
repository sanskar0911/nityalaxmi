import React, { useState } from 'react';
import { postTransaction } from '../api';
import { useNavigate } from 'react-router-dom';
export default function AddExpense(){
  const [amount,setAmount]=useState('');
  const [category,setCategory]=useState('groceries');
  const [note,setNote]=useState('');
  const [err,setErr]=useState('');
  const navigate = useNavigate();
  async function submit(){
    try {
      const r = await postTransaction({ type: 'expense', amount: Number(amount), category, note });
      navigate('/');
    } catch (e) {
      setErr(e.response?.data?.error || e.message);
    }
  }
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Add Expense</h3>
        <div className="mt-3 space-y-2">
          <input value={amount} onChange={e=>setAmount(e.target.value)} className="w-full p-2 border rounded" placeholder="Amount"/>
          <input value={category} onChange={e=>setCategory(e.target.value)} className="w-full p-2 border rounded" placeholder="Category"/>
          <input value={note} onChange={e=>setNote(e.target.value)} className="w-full p-2 border rounded" placeholder="Note"/>
          {err && <div className="text-red-500">{err}</div>}
          <button onClick={submit} className="w-full py-2 bg-primary text-white rounded">Add Expense</button>
        </div>
      </div>
    </div>
  );
}
