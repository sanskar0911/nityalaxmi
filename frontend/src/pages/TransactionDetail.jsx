import React, { useEffect, useState } from 'react';
import { getTransactions } from '../api';
import { useParams } from 'react-router-dom';
export default function TransactionDetail(){
  const { id } = useParams();
  const [tx, setTx] = useState(null);
  useEffect(()=>{ load(); },[]);
  async function load(){
    const all = await getTransactions();
    setTx(all.find(t=>t.id===id));
  }
  if(!tx) return <div className="p-4">Loading...</div>;
  return (
    <div className="p-4">
      <div className="max-w-2xl bg-white rounded shadow p-4">
        <div className="flex justify-between">
          <div>
            <div className="font-semibold">{tx.category}</div>
            <div className="text-xs text-gray-500">{tx.type} • {new Date(tx.date).toLocaleString()}</div>
            <div className="text-sm mt-2">{tx.note}</div>
          </div>
          <div className="text-xl font-bold">₹{tx.amount}</div>
        </div>
        <pre className="mt-4 text-xs bg-gray-100 p-2 rounded">{JSON.stringify(tx.metadata || {}, null, 2)}</pre>
      </div>
    </div>
  )
}
