import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function OTP() {
  const [otp, setOtp] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();
  // Fixed OTP is 123456 — show it on screen per requirement
  const FIXED = '123456';
  async function handle() {
    if(otp === FIXED) {
      localStorage.setItem('nityalxmi_logged_in', 'true');
      navigate('/');
    } else {
      setErr('Invalid OTP');
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-bgLight">
      <div className="w-full max-w-sm p-6 bg-white rounded shadow">
        <h3 className="text-lg font-semibold">OTP Verification</h3>
        <p className="text-sm text-gray-600">Enter the OTP shown below to complete login.</p>
        <div className="bg-gray-50 p-3 rounded mt-3">
          <div className="font-mono text-xl text-center">{FIXED}</div>
          <div className="text-xs text-gray-500 mt-1 text-center">(Fixed OTP for demo)</div>
        </div>
        <div className="mt-3">
          <input type="text" value={otp} onChange={e=>setOtp(e.target.value)} placeholder="Enter OTP" className="w-full p-2 border rounded"/>
          {err && <div className="text-red-500 mt-2">{err}</div>}
          <button onClick={handle} className="mt-3 w-full py-2 bg-primary text-white rounded">Verify</button>
        </div>
      </div>
    </div>
  );
}
