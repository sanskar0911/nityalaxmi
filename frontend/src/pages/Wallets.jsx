import React from 'react';
export default function Wallets(){
  const wallets = [{name:'Main', balance:12000}, {name:'Savings', balance:5000}];
  return (
    <div className="p-4">
      <div className="max-w-xl mx-auto bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Wallets</h3>
        <div className="mt-3 space-y-2">
          {wallets.map(w=>(
            <div className="flex justify-between" key={w.name}><div>{w.name}</div><div>₹{w.balance}</div></div>
          ))}
        </div>
      </div>
    </div>
  )
}
