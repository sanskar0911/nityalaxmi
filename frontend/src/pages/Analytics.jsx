import React, { useEffect, useState } from 'react';
import { getAnalytics } from '../api';
import SmallPie from '../components/Charts/PieChart';
import SimpleBar from '../components/Charts/BarChart';
export default function Analytics(){
  const [data,setData] = useState({});
  useEffect(()=>{ load(); },[]);
  async function load(){ setData(await getAnalytics()); }
  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-2 bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Analytics (wide)</h3>
          <SimpleBar data={data.totals}/>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Spending share</h3>
          <SmallPie data={data.totals}/>
        </div>
      </div>
    </div>
  )
}
