import React from 'react';
export default function EPFO(){
  // Mock values only (no integration)
  const data = { uan: '100200300', employer: 'ACME Pharma', balance: '₹123,456.78', lastContribution: '2025-11-01' };
  return (
    <div className="p-4">
      <div className="max-w-xl mx-auto bg-white p-4 rounded shadow">
        <h3 className="font-semibold">EPFO (mock)</h3>
        <div className="mt-3 space-y-2">
          <div><strong>UAN:</strong> {data.uan}</div>
          <div><strong>Employer:</strong> {data.employer}</div>
          <div><strong>Balance:</strong> {data.balance}</div>
          <div><strong>Last Contribution:</strong> {data.lastContribution}</div>
        </div>
      </div>
    </div>
  )
}
