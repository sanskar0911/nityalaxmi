import React, { useEffect, useState } from 'react';
import { getGoals, postGoal } from '../api';
export default function Goals(){
  const [list,setList]=useState([]);
  const [name,setName]=useState('');
  const [target,setTarget]=useState(0);
  useEffect(()=>{ load(); },[]);
  async function load(){ setList(await getGoals()); }
  async function add(){ const g=await postGoal({ name, target }); setList(prev=>[g,...prev]); setName(''); setTarget(0); }
  return (
    <div className="p-4">
      <div className="max-w-3xl mx-auto">
        <h3 className="font-semibold">Goals</h3>
        <div className="mt-3 bg-white p-4 rounded shadow">
          <div className="grid grid-cols-3 gap-2">
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Goal name" className="p-2 border rounded col-span-2"/>
            <input type="number" value={target} onChange={e=>setTarget(e.target.value)} placeholder="Target" className="p-2 border rounded"/>
          </div>
          <div className="mt-2"><button onClick={add} className="px-4 py-2 bg-primary text-white rounded">Add Goal</button></div>
        </div>
        <div className="mt-4 space-y-2">
          {list.map(g=>(
            <div key={g.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
              <div>
                <div className="font-medium">{g.name}</div>
                <div className="text-xs text-gray-500">Saved: ₹{g.saved} / ₹{g.target}</div>
              </div>
              <div className="text-sm">{((g.saved||0)/g.target*100||0).toFixed(0)}%</div>
            </div>
          ))}
          {list.length===0 && <div className="text-gray-500">No goals yet</div>}
        </div>
      </div>
    </div>
  )
}
