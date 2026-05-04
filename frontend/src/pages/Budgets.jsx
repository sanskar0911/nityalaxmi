import React, { useEffect, useState } from 'react';
import { getBudgets, postBudget } from '../api';
export default function Budgets(){
  const [list,setList]=useState([]);
  const [name,setName]=useState('');
  const [limit,setLimit]=useState(0);
  useEffect(()=>{ load(); },[]);
  async function load(){ setList(await getBudgets()); }
  async function add(){ const b=await postBudget({ name, limit }); setList(prev=>[b,...prev]); setName(''); setLimit(0); }
  return (
    <div className="p-4">
      <div className="max-w-3xl mx-auto">
        <h3 className="font-semibold">Budgets</h3>
        <div className="mt-3 bg-white p-4 rounded shadow">
          <div className="grid grid-cols-3 gap-2">
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Category name" className="p-2 border rounded col-span-2"/>
            <input type="number" value={limit} onChange={e=>setLimit(e.target.value)} placeholder="Limit" className="p-2 border rounded"/>
          </div>
          <div className="mt-2"><button onClick={add} className="px-4 py-2 bg-primary text-white rounded">Add Budget</button></div>
        </div>
        <div className="mt-4 space-y-2">
          {list.map(b=>(
            <div key={b.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-medium">{b.name}</div>
                <div className="text-xs text-gray-500">Spent: ₹{(b.spent||0).toFixed(2)} / ₹{b.limit}</div>
              </div>
              <div className="text-sm">{((b.spent||0)/b.limit*100||0).toFixed(0)}%</div>
            </div>
          ))}
          {list.length===0 && <div className="text-gray-500">No budgets yet</div>}
        </div>
      </div>
    </div>
  )
}
