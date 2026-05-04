import React from 'react';
export default function SMSPopup({show, onClose, title, body}) {
  if(!show) return null;
  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="bg-white shadow-lg rounded-lg p-4 w-80">
        <div className="flex justify-between items-start">
          <div>
            <div className="font-semibold">{title}</div>
            <div className="text-sm text-gray-600">{body}</div>
          </div>
          <button onClick={onClose} className="text-gray-400">✕</button>
        </div>
      </div>
    </div>
  );
}
