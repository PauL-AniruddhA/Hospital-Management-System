
import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Plus,
} from "lucide-react";

import { FaFacebook } from "react-icons/fa";
import { BsInstagram, BsTwitter } from "react-icons/bs";

const FOOTER_COLUMNS = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "Categories", href: "#categories" },
      { label: "Medicines", href: "#products" },
      { label: "Offers", href: "#offers" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "My Account", href: "#footer" },
      { label: "Track Order", href: "#footer" },
      { label: "Return Policy", href: "#footer" },
      { label: "FAQs", href: "#footer" },
    ],
  },
];

export default function PharmaFooter() {
  return (
    <footer className="epharma-footer" id="footer">
      <div className="epharma-container">
        <div className="epharma-footer-main">
          <div className="epharma-footer-brand">
            <a href="/"className="epharma-logo epharma-footer-logo">
              <div className="epharma-logo-icon">
                <Plus size={27} strokeWidth={3} />
              </div>

              <div className="epharma-logo-text">
                <div className="epharma-logo-textarea">
                  <strong className="epharma-logo-textarea-a">
                    ams
                  </strong>
                  <strong className="epharma-logo-textarea-b">
                    Pharma
                  </strong>
                </div>

                <span>YOUR HEALTH, OUR PRIORITY</span>
              </div>
            </a>

            <p>
              Your trusted destination for genuine medicines,
              healthcare products and everyday wellness essentials.
            </p>

            <div className="epharma-socials">
              <a href="#footer" aria-label="Facebook">
                <FaFacebook />
              </a>

              <a href="#footer" aria-label="Instagram">
                <BsInstagram />
              </a>

              <a href="#footer" aria-label="Twitter">
                <BsTwitter />
              </a>
            </div>
          </div>

          {/* FOOTER LINKS */}
          {FOOTER_COLUMNS.map(({ title, links }) => (
            <div className="epharma-footer-column" key={title}>
              <h3>{title}</h3>

              {links.map(({ label, href }) => (
                <a href={href} key={label}>
                  {label}
                </a>
              ))}
            </div>
          ))}

          {/* CONTACT */}
          <div className="epharma-footer-column epharma-footer-contact">
            <h3>Get in Touch</h3>

            <span>
              <Phone size={16} />
              +91 XXXXX XXXXX
            </span>

            <span>
              <Mail size={16} />
              support@epharma.com
            </span>

            <span>
              <MapPin size={16} />
              Guwahati, Assam, India
            </span>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="epharma-footer-bottom">
          <span>
            © 2026 AMS Pharma. All rights reserved.
          </span>

          <div>
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
