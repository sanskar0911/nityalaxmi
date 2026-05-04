import React, { useEffect, useState } from 'react';
import { getAccount, getAnalytics } from '../api';

// Rule-based AI coach
function generateTips(account, analytics) {
  const tips = [];
  const avgDailyBurn = (Object.values(analytics.totals || {}).reduce((a,b)=>a+Math.abs(b),0) / 30) || 0;
  if(account && account.balance < account.minBalance + (avgDailyBurn*7)) {
    tips.push('Your balance is low for the next week. Consider topping up or cutting discretionary spend.');
  } else {
    tips.push('Balance looks healthy. Keep saving 10% monthly.');
  }
  // Overspending
  (Object.entries(analytics.totals || {})).forEach(([cat,amt])=>{
    if(Math.abs(amt) > 10000) {
      tips.push(`High spending in ${cat}. Consider reducing by ₹${Math.floor(Math.abs(amt)/10)}.`);
    }
  });
  // Forecast
  tips.push(`30-day forecasted spend: ₹${Math.round(Object.values(analytics.totals||{}).reduce((a,b)=>a+Math.abs(b),0))}`);
  return tips;
}

export default function AICoach(){
  const [acct,setAcct] = useState(null);
  const [analytics, setAnalytics] = useState({});
  const [tips, setTips] = useState([]);
  useEffect(()=>{ load(); },[]);
  async function load(){
    const a = await getAccount();
    const an = await getAnalytics();
    setAcct(a); setAnalytics(an);
    setTips(generateTips(a, an));
  }
  return (
    <div className="p-4">
      <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
        <h3 className="font-semibold">AI Coach</h3>
        <div className="mt-3 space-y-2">
          {tips.map((t,i)=>(<div key={i} className="p-2 bg-gray-50 rounded">{t}</div>))}
        </div>
      </div>
    </div>
  )
}
