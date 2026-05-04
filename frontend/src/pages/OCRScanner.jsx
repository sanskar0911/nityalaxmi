import React, { useState } from 'react';
import OCRUpload from '../components/OCRUpload';
import { postTransaction } from '../api';
import { useNavigate } from 'react-router-dom';

export default function OCRScanner(){
  const [parsed, setParsed] = useState(null);
  const navigate = useNavigate();

  async function onParsed(data) {
    setParsed(data);
  }
  async function createExpenseFromFirstAmount() {
    if(!parsed || !parsed.amounts || parsed.amounts.length===0) return;
    const amt = parsed.amounts[0];
    await postTransaction({ type: 'expense', amount: amt, category: 'receipt', note: 'From OCR' });
    navigate('/');
  }
  return (
    <div className="p-4 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <h3 className="font-semibold">OCR Scanner</h3>
        <p className="text-sm text-gray-600">Upload receipt to extract amounts</p>
        <div className="mt-4">
          <OCRUpload onParsed={onParsed}/>
          {parsed && (
            <div className="mt-3 bg-white p-3 rounded shadow">
              <div className="text-sm">Parsed amounts: {parsed.amounts.join(', ') || 'none'}</div>
              <div className="mt-2 flex gap-2">
                <button onClick={createExpenseFromFirstAmount} className="px-3 py-1 bg-primary text-white rounded">Create Expense</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
