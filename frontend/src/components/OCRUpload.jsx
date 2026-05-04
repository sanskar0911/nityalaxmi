import React, { useState } from 'react';
import Tesseract from 'tesseract.js';
import { parseOCR } from '../api';

export default function OCRUpload({onParsed}) {
  const [processing, setProcessing] = useState(false);
  const [text, setText] = useState('');
  async function handleFile(e) {
    const file = e.target.files[0];
    if(!file) return;
    setProcessing(true);
    const { data: { text } } = await Tesseract.recognize(file, 'eng', { logger:m=>{} });
    setText(text);
    // send to backend parse
    const parsed = await parseOCR(text);
    setProcessing(false);
    onParsed && onParsed(parsed);
  }
  return (
    <div className="p-4 bg-white rounded shadow">
      <label className="block mb-2">Upload receipt/image (OCR)</label>
      <input type="file" accept="image/*" onChange={handleFile}/>
      {processing && <div className="mt-2 text-sm text-gray-600">Processing OCR...</div>}
      {text && <pre className="text-xs mt-2 p-2 bg-gray-100 rounded max-h-40 overflow-auto">{text}</pre>}
    </div>
  )
}
