import React from 'react';
export default function RationCard(){
  const data = { name: 'Sanskar G.', cardNo: 'RC-1234-5678', familyMembers: 4, entitlement: '10kg/month' };
  return (
    <div className="p-4">
      <div className="max-w-sm mx-auto bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Ration Card (mock)</h3>
        <div className="mt-3">
          <div><strong>Name:</strong> {data.name}</div>
          <div><strong>Card No:</strong> {data.cardNo}</div>
          <div><strong>Members:</strong> {data.familyMembers}</div>
          <div><strong>Entitlement:</strong> {data.entitlement}</div>
        </div>
      </div>
    </div>
  )
}
