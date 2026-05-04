import React, { useState } from 'react';
import { fraudCheck } from '../api';
export default function FraudProtection(){
  const [text,setText] = useState('');
  const [res,setRes] = useState(null);
  async function check(){
    setRes(await fraudCheck(text));
  }
  return (
    <div className="p-4">
      <div className="max-w-2xl mx-auto bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Fraud Protection</h3>
        <textarea className="w-full p-2 border rounded" rows={4} value={text} onChange={e=>setText(e.target.value)}/>
        <div className="mt-2 flex gap-2">
          <button onClick={check} className="px-3 py-1 bg-primary text-white rounded">Check</button>
        </div>
        {res && <div className="mt-3 p-3 bg-gray-50 rounded">
          <div>Risk: <strong>{res.risk}</strong></div>
          <div>Found: {res.found.join(', ')}</div>
          <div className="mt-2">Tips: <ul className="list-disc ml-6">{res.tips.map((t,i)=>(<li key={i}>{t}</li>))}</ul></div>
        </div>}
      </div>
    </div>
  )
}
