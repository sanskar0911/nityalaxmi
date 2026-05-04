import React from 'react';
export default function DataBackup(){
  return (
    <div className="p-4">
      <div className="max-w-lg mx-auto bg-white p-4 rounded shadow">
        <h3 className="font-semibold">Data Backup</h3>
        <div className="mt-3">
          <button className="px-4 py-2 bg-primary text-white rounded">Export to CSV</button>
        </div>
      </div>
    </div>
  )
}
