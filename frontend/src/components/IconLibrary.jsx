import React from 'react';
export const IconWallet = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="2" y="6" width="20" height="14" rx="2"/><path d="M16 10v2"/></svg>
);
export const IconOCR = () => (
  <svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 7h4M4 17h4M16 7h4M16 17h4M8 7v10M12 7v10" stroke="currentColor" fill="none"/></svg>
);
export const IconBudget = ()=> (
  <svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" fill="none"/><path d="M12 7v6l4 2" stroke="currentColor" fill="none"/></svg>
);
export const IconAI = ()=> (
  <svg width="24" height="24" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" fill="none"/><path d="M8 12h8M12 8v8" stroke="currentColor" fill="none"/></svg>
);
export default function IconLibrary() {
  return (
    <div className="flex gap-3 flex-wrap">
      <IconWallet/><IconOCR/><IconBudget/><IconAI/>
    </div>
  );
}
