import React, { useState } from 'react';
import { createAccount } from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email,setEmail] = useState('');
  const [balance,setBalance] = useState(0);
  const [minBalance,setMinBalance] = useState(0);
  const [err,setErr] = useState('');
  const navigate = useNavigate();
  async function handleSubmit(e) {
    e.preventDefault();
    if(!email) return setErr('Email required');
    const acct = await createAccount(email, Number(balance), Number(minBalance));
    // store in local storage (simple auth simulation)
    localStorage.setItem('nityalxmi_account', JSON.stringify(acct));
    // navigate to OTP
    navigate('/otp');
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-bgLight">
      <div className="w-full max-w-md p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Create / Login</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm">Email</label>
            <input className="w-full p-2 border rounded" value={email} onChange={e=>setEmail(e.target.value)}/>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-sm">Initial balance</label>
              <input type="number" className="w-full p-2 border rounded" value={balance} onChange={e=>setBalance(e.target.value)}/>
            </div>
            <div>
              <label className="block text-sm">Reserved (min balance)</label>
              <input type="number" className="w-full p-2 border rounded" value={minBalance} onChange={e=>setMinBalance(e.target.value)}/>
            </div>
          </div>
          {err && <div className="text-red-500">{err}</div>}
          <button type="submit" className="w-full py-2 bg-primary text-white rounded">Continue</button>
        </form>
      </div>
    </div>
  );
}
