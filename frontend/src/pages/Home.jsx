import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { getAccount, getAnalytics, getTransactions } from '../api';
import SmallPie from '../components/Charts/PieChart';
import WeeklyChart from '../components/Charts/WeeklyChart';
import SMSPopup from '../components/SMSPopup';
import { Link } from 'react-router-dom';

export default function Home(){
  const [acct, setAcct] = useState(null);
  const [analytics, setAnalytics] = useState({});
  const [tx, setTx] = useState([]);
  const [sms, setSms] = useState({show:false, title:'', body:''});
  useEffect(()=> {
    load();
  }, []);
  async function load(){
    setAcct(await getAccount());
    setAnalytics(await getAnalytics());
    setTx(await getTransactions());
  }
  return (
    <div className="min-h-screen">
      <Header title="Home"/>
      <div className="md:flex">
        <div className="md:w-64 hidden md:block p-4">
          <div className="bg-white p-4 rounded shadow">
            <div className="text-xs text-gray-500">Balance</div>
            <div className="text-2xl font-semibold">₹{acct?.balance?.toFixed(2) || '0.00'}</div>
            <div className="text-sm text-gray-600">Reserved ₹{acct?.minBalance?.toFixed(2) || '0.00'}</div>
            <div className="mt-3 flex gap-2">
              <button onClick={()=>setSms({show:true,title:'Topup Reminder',body:'You have low reserved funds'})} className="px-3 py-1 bg-secondary text-white rounded">Send SMS</button>
              <Link to="/add" className="px-3 py-1 bg-primary text-white rounded">Add</Link>
            </div>
          </div>
          <div className="mt-4">
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-gray-600">Quick Actions</div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Link to="/ocr" className="p-2 border rounded text-center">OCR</Link>
                <Link to="/invoice" className="p-2 border rounded text-center">Invoice</Link>
                <Link to="/budgets" className="p-2 border rounded text-center">Budgets</Link>
                <Link to="/ai" className="p-2 border rounded text-center">AI Coach</Link>
              </div>
            </div>
          </div>
        </div>

        <main className="flex-1 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded shadow">
              <div className="font-semibold">Spending categories (30d)</div>
              <SmallPie data={analytics.totals}/>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="font-semibold">Weekly trend</div>
              <WeeklyChart data={analytics.weekly}/>
            </div>
          </div>

          <div className="mt-4 bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center">
              <div className="font-semibold">Recent transactions</div>
              <Link to="/transactions" className="text-sm text-primary">View all</Link>
            </div>
            <div className="mt-3 space-y-2">
              {(tx || []).slice(0,6).map(t=>(
                <div key={t.id} className="flex justify-between items-center border-b pb-2">
                  <div>
                    <div className="font-medium">{t.type} • {t.category}</div>
                    <div className="text-xs text-gray-500">{new Date(t.date).toLocaleString()}</div>
                  </div>
                  <div className={`font-semibold ${t.type==='expense' ? 'text-red-500' : 'text-green-600'}`}>₹{t.amount}</div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
      <SMSPopup show={sms.show} onClose={()=>setSms({show:false})} title={sms.title} body={sms.body} />
    </div>
  );
}
