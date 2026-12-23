import React from 'react'
import { FileText } from "lucide-react";

export function AppraisalsAside() {
  return (
    <div className="coming-soon">
      <FileText size={40} strokeWidth={1.5} />
      <h2 className="coming-soon__title">AppraisalsAside</h2>
      <p className="coming-soon__desc">This section is under construction.</p>
    </div>
  );
}

export default function Appraisals() {
  return (
    <div className="coming-soon">
      <FileText size={40} strokeWidth={1.5} />
      <h2 className="coming-soon__title">Attendance and Leave </h2>
      <p className="coming-soon__desc">This section is under construction.</p>
    </div>
  );
}
