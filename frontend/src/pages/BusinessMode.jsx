import React, { useState, useEffect } from 'react';
import { getTransactions } from '../api';

export default function BusinessMode(){
  const [tx, setTx] = useState([]);
  const [invoice, setInvoice] = useState({ toName:'Customer', items: [{ desc: 'Service', amount: 1000 }] });
  const [udhaar, setUdhaar] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(()=>{ load(); },[]);
  async function load(){
    const all = await getTransactions();
    setTx(all);
    // udhaar = transactions tagged with metadata.udhaar or category 'udhaar'
    setUdhaar(all.filter(t => t.category === 'udhaar' || (t.metadata && t.metadata.udhaar)));
  }

  async function createInvoice(){
    const blob = await fetch('http://localhost:4000/invoice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invoice)
    }).then(r=>r.blob());
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'invoice.pdf'; a.click();
  }

  return (
    <div className="p-4">
      <div className="max-w-6xl mx-auto">
        <h3 className="font-semibold text-2xl">Business Mode</h3>
        <p className="text-sm text-gray-600">Quick access for invoices, udhaar, reminders and business transactions.</p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="col-span-2 bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold">Quick Actions</h4>
                <div className="text-xs text-gray-500">Create invoice or add udhaar</div>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>window.scrollTo({top:document.body.scrollHeight, behavior:'smooth'})} className="px-3 py-2 bg-primary text-white rounded">Create Invoice</button>
                <button onClick={()=>alert('Use "Add Expense" to record Udhaar.')} className="px-3 py-2 border rounded">Record Udhaar</button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 border rounded">
                <h5 className="font-medium">Recent Business Transactions</h5>
                <div className="mt-2 space-y-2">
                  {tx.filter(t => ['invoice','business','udhaar','investment','topup'].includes(t.category) || t.category==='business' || true).slice(0,8).map(t=>(
                    <div key={t.id} className="flex justify-between items-center p-2 rounded hover:bg-gray-50">
                      <div>
                        <div className="font-medium">{t.note || t.category}</div>
                        <div className="text-xs text-gray-500">{new Date(t.date).toLocaleString()}</div>
                      </div>
                      <div className={`font-semibold ${t.type==='expense' ? 'text-red-500' : 'text-green-600'}`}>₹{t.amount}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 border rounded">
                <h5 className="font-medium">Udhaar & Reminders</h5>
                {udhaar.length===0 && <div className="text-gray-500 mt-2">No udhaar items found.</div>}
                <div className="mt-2 space-y-2">
                  {udhaar.map(u=>(
                    <div key={u.id} className="flex justify-between items-center p-2 rounded border">
                      <div>
                        <div className="font-medium">{u.note || 'Udhaar'}</div>
                        <div className="text-xs text-gray-500">{new Date(u.date).toLocaleDateString()}</div>
                      </div>
                      <div>₹{u.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">Invoice Generator</h4>
            <div className="mt-3">
              <label className="text-xs">To</label>
              <input value={invoice.toName} onChange={e=>setInvoice({...invoice,toName:e.target.value})} className="w-full p-2 border rounded" />
              <div className="mt-2">
                {invoice.items.map((it, idx)=>(
                  <div key={idx} className="flex gap-2 mt-2">
                    <input value={it.desc} onChange={e=>{ const items=[...invoice.items]; items[idx].desc=e.target.value; setInvoice({...invoice, items})}} className="flex-1 p-2 border rounded"/>
                    <input value={it.amount} onChange={e=>{ const items=[...invoice.items]; items[idx].amount=Number(e.target.value); setInvoice({...invoice, items})}} className="w-24 p-2 border rounded"/>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={()=>setInvoice({...invoice, items:[...invoice.items,{desc:'New',amount:0}]})} className="px-3 py-1 border rounded">Add Item</button>
                <button onClick={createInvoice} className="px-3 py-1 bg-primary text-white rounded">Download PDF</button>
              </div>
              <div className="text-xs text-gray-500 mt-2">Tip: After downloading, record the invoice as income to reflect in reports.</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
