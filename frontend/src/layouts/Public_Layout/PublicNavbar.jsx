import React, { useEffect, useState } from 'react'
import "../../styles/Layouts/Public-Home.css"
import logo from "../../assets/Logo-Animation/Colored-Logo.png";
import departments from '../../mock/depertment';
import { ChevronDown, CalendarDays } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import Hospital_Brand from '../../components/common/Hospital_Brand';
Hospital_Brand
export default function PublicNavbar() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav className={`publicnavbar ${isHomePage && !scrolled ? "publicnavbar-transparent" : "publicnavbar-solid"}`}>
      <div className="public-navbar-container">

        <div className="public-navbar-logo">
          {/* <img src={logo} alt="AIG Hospitals"/> */}
          <Hospital_Brand />
        </div>

        <ul className="public-navbar-links">

          {/* ABOUT US section */}
          <li className="public-nav-dropdown public_about-dropdown">
            <span>About Us</span>
            <ChevronDown size={16} />

            <div className="public_about-menu">

              <Link to="/about/overview" className="public_about-menu-item">
                <span className="public_about-arrow">→</span>
                <span>Overview</span>
              </Link>

              <Link to="/about/history" className="public_about-menu-item">
                <span className="public_about-arrow">→</span>
                History
              </Link>

              <Link to="/about/board-of-directors" className="public_about-menu-item">
                <span className="public_about-arrow">→</span>
                Board of Directors
              </Link>

              <Link to="/about/chairman-message" className="public_about-menu-item">
                <span className="public_about-arrow">→</span>
                Chairman's Message
              </Link>
            </div>
          </li>

          {/* SPECIALITIES section */}
          <li className="public-nav-dropdown">
            <span>Specialities</span>
            <ChevronDown size={16} />

            <div className="public_mega-menu">
              <div className="public_mega-menu-header">
                <span>SPECIALITIES</span>
              </div>

              <div className="public_mega-menu-grid">
                {departments.map((department) => (
                  <Link
                    key={department.id}
                    to={`/departments/${department.slug}`}
                    className="public_mega-menu-item"
                  >
                    <span className="public_menu-dot"></span>
                    <span className="public_menu-text">
                      {department.name}
                    </span>

                    <span className="public_menu-arrow">
                      →
                    </span>
                  </Link>
                ))}
              </div>

              <div className="public_mega-menu-footer">
                <Link to={'/book-appointment'}>
                  <button className="public_view-all-btn">
                    <span>View All Specialities →</span>
                  </button>
                </Link>
              </div>
            </div>
          </li>

          {/* OTHERS Section */}
          <li className='public-nav-linked'><Link to={'/AMS/Doctor'}>Find A Doctor</Link></li>

          <li className='public-nav-linked'><Link to={'/AMS/healthpackages'}>Health Packages</Link></li>

          <li className='public-nav-linked'><Link to={'/pharmacy'}>Hospital Pharmacy</Link></li>
        </ul>

        {/* BOOK APPOINTMENT BUTTON */}
        <div className="public-navbar-actions">
          <Link to={'/book-appointment'}>
            <button className="public_appointment-btn">
              <CalendarDays size={18} />
              Book Appointment
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
