import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
export default function WeeklyChart({data}) {
  const d = (data||[]).map((w,i)=>({ day: `Day ${i+1}`, spent: w.spent }));
  return (
    <div style={{width:'100%',height:200}}>
      <ResponsiveContainer>
        <AreaChart data={d}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip/>
          <Area dataKey="spent" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
