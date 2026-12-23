import React from 'react'
import { FileText } from "lucide-react";

export function Hospital_NoticeAside() {
  return (
    <div className="coming-soon">
      <FileText size={40} strokeWidth={1.5} />
      <h2 className="coming-soon__title">Hospital_NoticeAside</h2>
      <p className="coming-soon__desc">This section is under construction.</p>
    </div>
  );
}

export default function Hospital_Notice () {
  return (
    <div className="coming-soon">
      <FileText size={40} strokeWidth={1.5} />
      <h2 className="coming-soon__title">Hospital Notices</h2>
      <p className="coming-soon__desc">This section is under construction.</p>
    </div>
  );
}

