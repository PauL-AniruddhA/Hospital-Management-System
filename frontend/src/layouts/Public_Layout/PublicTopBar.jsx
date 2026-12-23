
import { useEffect, useRef, useState } from "react";
import {
  Phone,
  User,
  Bell,
  ChevronDown,
  LogOut,
  FileText,
  CalendarDays,
  Settings,
  UserRound,
  Activity
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import "../../styles/Layouts/Public-Home.css";

import { isAuthenticated } from "../../utils/tokenUtils";
import { getRole } from "../../utils/roleUtils";

export default function PublicTopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);
  const location = useLocation();

  const isHomePage = location.pathname === "/";
  const authenticated = isAuthenticated();
  const role = getRole();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Close dropdown after route change
  useEffect(() => {
    setProfileOpen(false);
  }, [location.pathname]);

  return (
    <div
      className={`publictopbar ${
        isHomePage && !scrolled
          ? "publictopbar-home"
          : "publictopbar-scrolled"
      }`}
    >

      {/* LEFT SECTION */}
      <div className="public-topbar-left">
        <Phone size={14} />
        <span>24/7 Ambulance Service :</span>
        <strong>040 4244 4244</strong>
      </div>


      {/* RIGHT SECTION */}
      <div className="public-topbar-right">

        <a href="/">Careers</a>
        <a href="/">Research</a>
        <a href="/">Conferences / Events</a>
        <a href="/">Contact Us</a>
        <a href="/">Blogs</a>

        <div className="public-topbar-divider"></div>


        {/* UNAUTHENTICATED */}
        {!authenticated ? (

          <Link to="/login" className="public-topbar_login-btn">
            <div className="public-topbar_user-profile-inner">
              <User size={14} />
              <span>Login</span>
            </div>
          </Link>

        ) : (

          <>
            {/* NOTIFICATIONS */}
            <button
              className="public-topbar_notification-btn"
              aria-label="Notifications"
            >
              <Bell size={17} />
              <span className="public-topbar_notification-badge">
                3
              </span>
            </button>


            {/* PROFILE DROPDOWN */}
            <div
              className="public-topbar_profile-dropdown"
              ref={profileRef}
            >

              <button
                type="button"
                className={`public-topbar_profile-trigger ${
                  profileOpen ? "active" : ""
                }`}
                onClick={() => setProfileOpen(!profileOpen)}
                aria-expanded={profileOpen}
                aria-haspopup="true"
              >
                <span className="public-topbar_avatar">
                  <UserRound size={15} />
                </span>

                <span className="public-topbar_greeting">
                  Hi, Rahul
                </span>

                <ChevronDown
                  size={14}
                  className={profileOpen ? "rotated" : ""}
                />
              </button>


              {/* DROPDOWN MENU */}
              {profileOpen && (

                <div className="public-topbar_profile-menu">

                  {/* PROFILE HEADER */}
                  <div className="public-topbar_menu-header">

                    <div className="public-topbar_menu-avatar">
                      <UserRound size={23} />
                    </div>

                    <div className="public-topbar_menu-user-info">
                      <strong>Rahul Sharma</strong>
                      <span>
                        {role || "User"}
                      </span>
                    </div>

                  </div>


                  {/* ACCOUNT SECTION */}
                  <div className="public-topbar_menu-section">

                    <span className="public-topbar_menu-label">
                      ACCOUNT
                    </span>

                    <Link to="/profile">
                      <User size={16} />
                      <span>My Profile</span>
                    </Link>

                    {role === "PATIENT" && (
                      <>
                        <Link to="/appointments">
                          <CalendarDays size={16} />
                          <span>My Appointments</span>
                        </Link>

                        <Link to="/medical-records">
                          <FileText size={16} />
                          <span>Medical Records</span>
                        </Link>

                        <Link to="/activity">
                          <Activity size={16} />
                          <span>My Activity</span>
                        </Link>
                      </>
                    )}

                    <Link to="/settings">
                      <Settings size={16} />
                      <span>Account Settings</span>
                    </Link>

                  </div>


                  {/* LOGOUT */}
                  <div className="public-topbar_menu-footer">

                    <Link
                      to="/logout"
                      className="public-topbar_logout-link"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </Link>

                  </div>

                </div>

              )}

            </div>
          </>

        )}

      </div>
    </div>
  );
}
