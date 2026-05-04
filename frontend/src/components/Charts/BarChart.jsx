import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
export default function SimpleBar({data}) {
  const arr = Object.keys(data||{}).map(k=>({ name:k, value: Math.abs(data[k]) }));
  return (
    <div style={{width:'100%',height:240}}>
      <ResponsiveContainer>
        <BarChart data={arr}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip/>
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
