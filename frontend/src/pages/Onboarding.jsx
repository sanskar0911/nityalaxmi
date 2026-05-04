import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
export default function Onboarding() {
  const steps = [
    { title: 'Welcome to NITYALXMI', desc: 'Smart money assistant' },
    { title: 'Secure', desc: 'Your data stays local' },
    { title: 'OCR & Analytics', desc: 'Scan receipts and view insights' },
    { title: 'Family & Business', desc: 'Share and manage' },
    { title: 'Let’s get started', desc: 'Create your account' }
  ];
  const [i, setI] = useState(0);
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-2xl p-6 bg-white rounded shadow">
        <div className="flex items-center gap-4">
          <img src="/src/assets/logo/logo-icon.svg" className="w-12 h-12" alt="logo"/>
          <div>
            <div className="text-xl font-semibold">{steps[i].title}</div>
            <div className="text-sm text-gray-600">{steps[i].desc}</div>
          </div>
        </div>
        <div className="mt-6">
          {i < steps.length - 1 ? (
            <div>
              <div className="h-48 flex items-center justify-center text-gray-400">Illustration {i+1}</div>
              <div className="flex justify-between mt-4">
                <button onClick={()=>setI(Math.max(0,i-1))} className="px-3 py-1 border rounded">Back</button>
                <button onClick={()=>setI(i+1)} className="px-4 py-2 bg-primary text-white rounded">Next</button>
              </div>
            </div>
          ) : (
            <div className="flex justify-between mt-4">
              <Link to="/login" className="px-4 py-2 bg-primary text-white rounded">Create Account</Link>
              <button onClick={()=>navigate('/login')} className="px-4 py-2 border rounded">Login</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
