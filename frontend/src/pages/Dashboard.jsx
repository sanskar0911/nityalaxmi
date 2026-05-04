import React from 'react';
export default function Dashboard(){
  return (
    <div className="p-4">
      <div className="max-w-6xl mx-auto">
        <h3 className="font-semibold">Web Dashboard</h3>
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow">Overview card</div>
          <div className="bg-white p-4 rounded shadow">Investments</div>
          <div className="bg-white p-4 rounded shadow">Reports</div>
        </div>
      </div>
    </div>
  )
}
