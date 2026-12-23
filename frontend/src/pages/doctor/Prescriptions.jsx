import React from 'react'
import { FileText } from "lucide-react";

export function PrescriptionsAside() {
  return (
    <div className="coming-soon">
      <FileText size={40} strokeWidth={1.5} />
      <h2 className="coming-soon__title">PrescriptionsAside</h2>
      <p className="coming-soon__desc">This section is under construction.</p>
    </div>
  );
}

export default function Prescriptions () {
  return (
    <div className="coming-soon">
      <FileText size={40} strokeWidth={1.5} />
      <h2 className="coming-soon__title">Patient Prescriotions</h2>
      <p className="coming-soon__desc">This section is under construction.</p>
    </div>
  );
}
