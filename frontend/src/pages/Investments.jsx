import React, { useEffect, useState } from 'react';
import { getInvestments, invest, getPortfolio } from '../api';
export default function Investments(){
  const [stocks,setStocks]=useState([]);
  const [amt,setAmt]=useState(1000);
  const [symbol,setSymbol]=useState('');
  const [portfolio,setPortfolio]=useState([]);
  useEffect(()=>{ load(); },[]);
  async function load(){
    setStocks(await getInvestments());
    setPortfolio(await getPortfolio());
  }
  async function buy(){
    await invest({ symbol, amount: Number(amt) });
    load();
  }
  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Investments</h3>
          <div className="mt-2 space-y-2">
            {stocks.map(s=>(<div key={s.symbol} className="flex justify-between items-center p-2 border rounded">
              <div>
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-gray-500">{s.symbol}</div>
              </div>
              <div>₹{s.price}</div>
            </div>))}
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Buy Stock</h3>
          <div className="mt-2">
            <input placeholder="Symbol" value={symbol} onChange={e=>setSymbol(e.target.value)} className="p-2 border rounded w-full"/>
            <input placeholder="Amount" value={amt} onChange={e=>setAmt(e.target.value)} type="number" className="p-2 border rounded w-full mt-2"/>
            <button onClick={buy} className="mt-2 px-4 py-2 bg-primary text-white rounded">Buy</button>
          </div>
          <div className="mt-4">
            <h4 className="font-medium">Portfolio</h4>
            {portfolio.map(p=>(
              <div key={p.id} className="flex justify-between p-2 border rounded mt-2">
                <div>{p.symbol} • {p.units.toFixed(2)} units</div>
                <div>₹{p.invested}</div>
              </div>
            ))}
            {portfolio.length===0 && <div className="text-gray-500 mt-2">No investments yet</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
