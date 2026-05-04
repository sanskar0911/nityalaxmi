import React, { useEffect, useState } from 'react';
import { getTransactions } from '../api';
import { Link } from 'react-router-dom';
export default function Transactions(){
  const [tx,setTx] = useState([]);
  useEffect(()=>{ load(); },[]);
  async function load(){ setTx(await getTransactions()); }
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Transactions</h2>
        <div className="bg-white rounded shadow">
          <div className="p-4 space-y-3">
            {tx.map(t=>(
              <Link to={`/transactions/${t.id}`} key={t.id} className="flex justify-between items-center p-2 rounded hover:bg-gray-50">
                <div>
                  <div className="font-medium">{t.category} • {t.type}</div>
                  <div className="text-xs text-gray-500">{new Date(t.date).toLocaleString()}</div>
                </div>
                <div className={`font-semibold ${t.type==='expense' ? 'text-red-500' : 'text-green-600'}`}>₹{t.amount}</div>
              </Link>
            ))}
            {tx.length===0 && <div className="text-gray-500 p-6">No transactions yet</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
