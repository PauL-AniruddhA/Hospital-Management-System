import React from 'react'
import { FileText } from "lucide-react";

export function DocPerformanceAside() {
  return (
    <div className="coming-soon">
      <FileText size={40} strokeWidth={1.5} />
      <h2 className="coming-soon__title">DocQueueAside</h2>
      <p className="coming-soon__desc">This section is under construction.</p>
    </div>
  );
} 


export default function DocPerformance() {
  return (
    <div className="coming-soon">
      <FileText size={40} strokeWidth={1.5} />
      <h2 className="coming-soon__title">Performance</h2>
      <p className="coming-soon__desc">This section is under construction.</p>
    </div>
  );
}
