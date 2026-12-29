import React from "react";
import { Cross } from "lucide-react";
import "../../styles/Components/Common/Hospital_Brand.css";

function Hospital_Brand({ entity = "default", name = "AMS", tagline = "HOSPITAL", icon: Icon = Cross }) {
  return (
    <div className="hospital-logo" data-entity={entity}>
      <span className="hospital-logo__icon">
        <svg viewBox="0 0 100 110" fill="none">
          <path
            d="M50 4 L91 19 V49 C91 75 73 94 50 105 C27 94 9 75 9 49 V19 Z"
            fill="#0879C5"
            stroke="#27B9EB"
            strokeWidth="3"
          />
          <path
            d="M43 28 H57 V40 H70 V54 H57 V67 H43 V54 H30 V40 H43 Z"
            fill="white"
          />
          <path
            d="M31 48 H42 L47 42 L53 55 L59 45 H69"
            stroke="#087BB8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <div className="hospital-logo__text">
        <span className="hospital-logo__name">{name} </span>
        <span className="hospital-logo__tagline">{tagline}</span>
      </div>
    </div>
  );
}

export default Hospital_Brand;