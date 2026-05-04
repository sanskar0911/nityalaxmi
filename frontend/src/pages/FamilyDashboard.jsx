import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function FamilyDashboard(){
  const [members, setMembers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('member');
  const [selected, setSelected] = useState(null);
  const [transactions, setTransactions] = useState({ personal: [], shared: [] });

  useEffect(()=>{ load(); },[]);
  async function load(){
    try {
      const res = await axios.get('http://localhost:4000/family');
      setMembers(res.data || []);
    } catch (e) {
      console.error('Failed to load family members', e);
      alert('Could not load family members. Make sure backend is running.');
    }
  }

  async function addMember(){
    if(!name || !email) return alert('Provide name and email');
    try {
      const res = await axios.post('http://localhost:4000/family/add', { name, email, role });
      setMembers(prev => [res.data, ...prev]);
      setName(''); setEmail(''); setRole('member');
    } catch (e) {
      console.error('Add member failed', e);
      alert('Add member failed: ' + (e.response?.data?.error || e.message));
    }
  }

  async function approveMember(id){
    try {
      await axios.post('http://localhost:4000/family/approve', { id });
      load();
    } catch (e) {
      console.error('Approve failed', e);
      alert('Approve failed: ' + (e.response?.data?.error || e.message));
    }
  }

  async function viewTransactions(member){
    setSelected(member);
    try {
      const res = await axios.get(`http://localhost:4000/family/${member.id}/transactions`);
      setTransactions(res.data);
    } catch (e) {
      console.error('Load member transactions failed', e);
      alert('Could not load transactions for member');
      setTransactions({ personal: [], shared: [] });
    }
  }

  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto">
        <h3 className="font-semibold text-2xl">Family Dashboard</h3>
        <p className="text-sm text-gray-600">Add members, approve requests, and inspect member transactions quickly.</p>

        <div className="mt-4 bg-white p-4 rounded shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" className="p-2 border rounded"/>
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="p-2 border rounded"/>
            <select value={role} onChange={e=>setRole(e.target.value)} className="p-2 border rounded">
              <option value="member">Member</option>
              <option value="parent">Parent</option>
              <option value="child">Child</option>
              <option value="partner">Partner</option>
            </select>
          </div>
          <div className="mt-3 flex gap-2">
            <button onClick={addMember} className="px-3 py-2 bg-primary text-white rounded">Add Member</button>
            <Link to="/approvals" className="px-3 py-2 border rounded">Go to Approvals</Link>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-medium">Members</h4>
            <div className="mt-2 space-y-2">
              {members.map(m=>(
                <div key={m.id} className="flex justify-between items-center p-2 border rounded">
                  <div>
                    <div className="font-medium">
                      {m.name}
                      {!m.approved && <span className="text-xs text-orange-500 ml-2">(pending)</span>}
                    </div>
                    <div className="text-xs text-gray-500">{m.email} • {m.role}</div>
                  </div>
                  <div className="flex gap-2">
                    {!m.approved && <button onClick={()=>approveMember(m.id)} className="px-2 py-1 bg-success text-white rounded text-sm">Approve</button>}
                    <button onClick={()=>viewTransactions(m)} className="px-2 py-1 border rounded text-sm">View Tx</button>
                  </div>
                </div>
              ))}
              {members.length===0 && <div className="text-gray-500 p-4">No family members yet</div>}
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-medium">Member Transactions</h4>
            {!selected && <div className="text-gray-500 p-4">Select a member to view details</div>}
            {selected && (
              <div className="mt-2">
                <div className="font-semibold">{selected.name} • {selected.role}</div>
                <div className="text-xs text-gray-500 mb-2">{selected.email}</div>

                <div className="mt-2">
                  <div className="font-medium">Personal</div>
                  {transactions.personal.length===0 && <div className="text-gray-500">No personal transactions</div>}
                  {transactions.personal.map(t=>(
                    <div key={t.id} className="flex justify-between items-center p-2 border rounded mt-2">
                      <div>
                        <div className="font-medium">{t.category}</div>
                        <div className="text-xs text-gray-500">{new Date(t.date).toLocaleString()}</div>
                      </div>
                      <div className={`font-semibold ${t.type==='expense' ? 'text-red-500' : 'text-green-600'}`}>₹{t.amount}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-3">
                  <div className="font-medium">Shared</div>
                  {transactions.shared.length===0 && <div className="text-gray-500">No shared transactions</div>}
                  {transactions.shared.map(t=>(
                    <div key={t.id} className="flex justify-between items-center p-2 border rounded mt-2">
                      <div>
                        <div className="font-medium">{t.note || t.category}</div>
                        <div className="text-xs text-gray-500">{new Date(t.date).toLocaleString()}</div>
                      </div>
                      <div className={`font-semibold ${t.type==='expense' ? 'text-red-500' : 'text-green-600'}`}>₹{t.amount}</div>
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
