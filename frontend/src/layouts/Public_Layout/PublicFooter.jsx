import React from "react";
import "../../styles/Layouts/Public-Home.css";
import { TfiEmail } from "react-icons/tfi";
import { MdEmail } from "react-icons/md";

const FULL_FOOTER_LINKS = {
  Services: ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Oncology", "Ophthalmology"],
  "Patient Portal": ["Book Appointment", "View Reports", "Billing", "Medical Records", "Pharmacy", "Insurance"],
  Hospital: ["About Us", "Our Doctors", "Careers", "News & Events", "Research", "CSR"],
};

// const COMPACT_FOOTER_LINKS = [
//   { label: "Departments", href: "/departments" },
//   { label: "Our Doctors", href: "/doctors" },
//   { label: "Contact", href: "/contact" },
//   { label: "Privacy", href: "/privacy" },
//   { label: "Help Center", href: "/help" },
// ];

// function CompactFooter() {
//   return (
//     <footer className="ams-footer">
//       <div className="ams-footer__inner">
//         {/* Brand */}
//         <div className="ams-footer__brand">
//           {/* <img
//             className="ams-footer__logo"
//             src="/assets/ams-logo.png" 
//             alt="AMS Hospital logo"
//           /> */}
//           <div className="ams-footer__brand-text">
//             <h3 className="ams-footer__name">AMS Hospital</h3>
//             <p className="ams-footer__tagline">Care • Compassion • Excellence</p>
//           </div>
//         </div>

//         <span className="ams-footer__divider" aria-hidden="true" />

//         {/* Links */}
//         <nav className="ams-footer__nav" aria-label="Footer">
//           {COMPACT_FOOTER_LINKS.map((l) => (
//             <a key={l.label} href={l.href} className="ams-footer__link">
//               {l.label}
//             </a>
//           ))}
//         </nav>

//         <span className="ams-footer__divider" aria-hidden="true" />

//         {/* Right side */}
//         <div className="ams-footer__meta">
//           <span className="ams-footer__copy">© 2026 AMS Hospital</span>
//           <span className="ams-footer__divider ams-footer__divider--short" aria-hidden="true" />
//           <span className="ams-footer__secure">
//             <svg
//               className="ams-footer__shield"
//               viewBox="0 0 24 24"
//               width="20"
//               height="20"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="1.6"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               aria-hidden="true"
//             >
//               <path d="M12 2.5 4.5 5.5v6c0 4.7 3.1 8.6 7.5 10 4.4-1.4 7.5-5.3 7.5-10v-6L12 2.5Z" />
//               <path d="m8.6 12.2 2.4 2.4 4.4-4.6" />
//             </svg>
//             Secure Patient Portal
//           </span>
//         </div>
//       </div>
//     </footer>
//   );
// }


// export default function Footer({ variant = "full" }) {
//   return variant === "compact" ? (
//     <CompactFooter />
//   ) : (
//     <FullFooter />
//   );
// }

// function FullFooter() {
//   return (
    
//   );
// }


export default function PublicFooter() {
  return  (
    <footer className="public-footer" id="contact">
      <div className="public-footer__container">
        <div className="public-footer__top">
          {/* Brand */}
          <div className="public-footer__brand">
            <div className="public-footer__logo">
              <div>
                <p className="public-footer__logo-name">AMS Hospital</p>
                <p className="public-footer__logo-tag">Care • Compassion • Excellence</p>
              </div>
            </div>
            <p className="public-footer__brand-desc">
              Providing world-class healthcare services through advanced medical expertise, compassionate patient care, and clinical excellence.
            </p>

            {/* Contact Info */}
            <div className="public-footer__contacts">
              <div className="public-footer__contact-item">
                <span>📍</span>
                <span>1234 MediCore Blvd, Healthcare City, HC 10001</span>
              </div>
              <div className="public-footer__contact-item">
                <span>📞</span>
                <a href="tel:+18001234567">24×7 Emergency : +91 98765 43210</a>
              </div>
              <div className="public-footer__contact-item">
                <span  className="public-footer__contact-item_1"><MdEmail/></span>
                <a href="mailto:care@medicore.health">info@amshospital.com</a>
              </div>
            </div>

            {/* Social */}
            <div className="public-footer__social">
              {["𝕏", "in", "f", "▶"].map((s, i) => (
                <a key={i} href="#" className="public-footer__social-btn">{s}</a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FULL_FOOTER_LINKS).map(([group, links]) => (
            <div key={group} className="public-footer__link-group">
              <h4 className="public-footer__link-title">{group}</h4>
              <ul className="public-footer__links">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="public-footer__link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Accreditation Badges */}
        <div className="public-footer__badges">
          {["NABH Accredited", "JCI Certified", "ISO 9001:2015", "HIPAA Compliant"].map((badge) => (
            <span key={badge} className="public-footer__badge">{badge}</span>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="public-footer__bottom">
          <p className="public-footer__copy">
            © {new Date().getFullYear()} AMS Hospital. All Rights Reserved.
          </p>
          <div className="public-footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
            <a href="#">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}