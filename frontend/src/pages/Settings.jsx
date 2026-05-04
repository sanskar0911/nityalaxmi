import React, { useState } from 'react';
import axios from 'axios';

export default function Settings(){
  const [notifications, setNotifications] = useState(true);
  const [fraudProtection, setFraudProtection] = useState(true);
  const [autoBackup, setAutoBackup] = useState(false);

  async function exportCSV(){
    try {
      const res = await axios.get('http://localhost:4000/export', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'transactions_export.csv');
      document.body.appendChild(link);
      link.click();
    } catch (e) {
      alert('Export failed: ' + (e.message || ''));
    }
  }

  function logout() {
    // clear demo session keys used by app
    localStorage.removeItem('nityalxmi_account');
    localStorage.removeItem('nityalxmi_logged_in');
    // for safety, clear any other app keys
    try { localStorage.removeItem('nityalxmi_token'); } catch(e){}
    window.location.href = '/login';
  }

  return (
    <div className="p-4">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h3 className="font-semibold text-2xl">Settings</h3>
        <p className="text-sm text-gray-600">Manage preferences, security, backups, and fraud protection.</p>

        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between p-3 border rounded">
            <div>
              <div className="font-medium">Notifications</div>
              <div className="text-xs text-gray-500">In-app notifications for payments and approvals</div>
            </div>
            <input type="checkbox" checked={notifications} onChange={e=>setNotifications(e.target.checked)} />
          </div>

          <div className="flex items-center justify-between p-3 border rounded">
            <div>
              <div className="font-medium">Fraud Protection</div>
              <div className="text-xs text-gray-500">Enable automatic scanning of suspicious messages</div>
            </div>
            <input type="checkbox" checked={fraudProtection} onChange={e=>setFraudProtection(e.target.checked)} />
          </div>

          <div className="flex items-center justify-between p-3 border rounded">
            <div>
              <div className="font-medium">Auto Backup</div>
              <div className="text-xs text-gray-500">Automatically backup data (mock)</div>
            </div>
            <input type="checkbox" checked={autoBackup} onChange={e=>setAutoBackup(e.target.checked)} />
          </div>

          <div className="flex gap-2">
            <button onClick={exportCSV} className="px-4 py-2 bg-primary text-white rounded">Export Transactions (CSV)</button>
            <button onClick={()=>alert('Data backup created (mock)')} className="px-4 py-2 border rounded">Backup Now</button>
          </div>

          <div className="mt-4 text-xs text-gray-500">
            <div><strong>Security note:</strong> OTP used in this demo is fixed (123456). For production, integrate a secure auth provider.</div>
          </div>

          <div className="mt-6">
            <button onClick={logout} className="w-full px-4 py-2 bg-red-500 text-white rounded">Logout</button>
          </div>

        </div>
      </div>
    </div>
  )
}
