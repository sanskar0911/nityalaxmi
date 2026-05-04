import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
const COLORS = ['#3D5AFE','#00C4FF','#7C4DFF','#FFAB00','#FF5252','#00C853'];
export default function SmallPie({data}) {
  const formatted = Object.keys(data||{}).map((k,i)=>({ name: k, value: Math.abs(data[k]) }));
  return (
    <div style={{width: '100%', height: 220}}>
      <ResponsiveContainer>
        <PieChart>
          <Pie dataKey="value" data={formatted} innerRadius={40} outerRadius={80} label>
            {formatted.map((entry, index)=>(<Cell key={index} fill={COLORS[index%COLORS.length]} />))}
          </Pie>
          <Tooltip/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
