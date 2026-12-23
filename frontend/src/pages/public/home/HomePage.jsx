import React, { useCallback, useEffect, useRef, useState } from "react";
import "../../../styles/Public/home.css";
// import hero1 from "../../../assets/hero-images/Hoispital Image 3.png";
import hero1 from "../../../assets/hero-images/AMS Hospital 1.png";
import hero2 from "../../../assets/hero-images/AMS Hospital 2.png";
import hero3 from "../../../assets/hero-images/AMS Hospital 3.png";
import hero4 from "../../../assets/hero-images/AMS Hospital 4.png";
import hero5 from "../../../assets/hero-images/AMS Hospital 5.png";
import hero6 from "../../../assets/hero-images/AMS Hospital 6.png";
import hero7 from "../../../assets/hero-images/AMS Hospital 7.png";
import hero8 from "../../../assets/hero-images/AMS Hospital 8.png";
import hero9 from "../../../assets/hero-images/AMS Hospital 9.png";
// import medicalTeam from "../../../assets/home/Diverse medical team by waterfront skyline.png";
import medicalTeam from "../../../assets/home/Medical team.png";
import PublicHome from '../../../layouts/Public_Layout/PublicHome';
import { Link } from 'react-router-dom';
import { ShieldPlus, CalendarDays, FlaskConical, Stethoscope, Building2, HeartPulse, ClipboardList, Pill, Ambulance, MapPin, Search, ArrowRight, Bell, UserRound, ChevronDown, Menu } from 'lucide-react';
import Department from '../common/Department';
import departments from '../../../mock/depertment';
// import PatientHomeSection from "../../patient/PatientHomeSection";
// import { isAuthenticated } from "../../../utils/tokenUtils";
// import { getRole } from "../../../utils/roleUtils";

const HERO_IMAGES = [
  hero1,
  hero2,
  hero3,
  hero4,
  hero5,
  hero6,
  hero7,
  hero8,
  hero9,

];

// const images = [hero1, hero2];
const HomePage = ({ onSearch }) => {

  const [activeImage, setActiveImage] = useState(0);
  const [incomingImage, setIncomingImage] = useState(null);
  const [revealImage, setRevealImage] = useState(false);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Guwahati, Assam");
  const [mobileMenu, setMobileMenu] = useState(false);

  const transitionTimeout = useRef(null);
  const revealTimeout = useRef(null);

  // Preload images
  useEffect(() => {
    HERO_IMAGES.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, []);

  // Background transition
  const changeBackground = useCallback(
    (nextIndex) => {
      if (incomingImage !== null || nextIndex === activeImage) return;

      clearTimeout(transitionTimeout.current);
      clearTimeout(revealTimeout.current);

      setIncomingImage(nextIndex);
      setRevealImage(false);

      revealTimeout.current = setTimeout(() => {
        setRevealImage(true);
      }, 60);

      transitionTimeout.current = setTimeout(() => {
        setActiveImage(nextIndex);
        setIncomingImage(null);
        setRevealImage(false);
      }, 2300);
    },
    [activeImage, incomingImage]
  );

  // Automatic slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      changeBackground(
        (activeImage + 1) % HERO_IMAGES.length
      );
    }, 6500);

    return () => clearInterval(interval);
  }, [activeImage, changeBackground]);

  // Cleanup
  useEffect(() => {
    return () => {
      clearTimeout(transitionTimeout.current);
      clearTimeout(revealTimeout.current);
    };
  }, []);

  // Search handler
  const handleSearch = (event) => {
    event.preventDefault();

    const payload = {
      query: search.trim(),
      location,
    };

    if (onSearch) {
      onSearch(payload);
    } else {
      console.log("AMS Search:", payload);
    }
  };

  // const authenticated = isAuthenticated();
  // const role = getRole();
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 15000);

    return () => clearInterval(timer);
  }, []);
  return (
    <>
      <PublicHome>
        {/* <div className="hero-overlay" />
        {authenticated && role === "PATIENT" ? (
          <PatientHomeSection />
        ) : ( */}
        <>
          <div className="hero-overlay" />

          {/* <section className="hero-section">
            {images.map((image, index) => (
              <div
                key={index}
                className={`hero-slide ${index === current ? "active" : ""
                  }`}
              >
                <img
                  key={`${current}-${index}`}
                  src={image}
                  alt={`Hospital ${index}`}
                  className={`hero-image ${index === 0
                    ? "aerial-animation"
                    : "entrance-animation"
                    }`}
                />
              </div>
            ))}
          </section> */}

          <section className="ams-hero">

            <svg
              className="ams-hero-wave"
              viewBox="0 0 1600 125"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* <defs>
                        <linearGradient id="amsWavePale" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#c9e1ff" />
                            <stop offset="100%" stopColor="#f6f9ff" />
                        </linearGradient>
                    </defs> */}

              {/* bright blue */}
              <path fill="#55aaf8" d="M0,10 C120,12 230,45 360,70 C500,97 660,109 800,109 C960,109 1120,100 1260,74 C1400,46 1490,6 1600,3 V125 H0 Z" />

              {/* soft blue */}
              <path fill="#8cc4fc" d="M0,27 C130,29 240,55 370,76 C510,99 660,110 800,110 C960,110 1120,102 1260,80 C1400,56 1490,24 1600,21 V125 H0 Z" />

              {/* pale front */}
              <path fill="#e3efff" d="M0,42 C140,45 250,65 380,82 C520,101 660,111 800,111 C960,111 1120,104 1260,87 C1400,68 1490,43 1600,40 V125 H0 Z" />
            </svg>

            <div className="ams-hero-media">

              <div
                className="ams-hero-image"
                style={{
                  backgroundImage: `url("${HERO_IMAGES[activeImage]}")`,
                }}
              />

              {incomingImage !== null && (
                <div
                  className={`ams-hero-image ams-hero-image-next ${revealImage ? "reveal" : ""
                    }`}
                  style={{
                    backgroundImage: `url("${HERO_IMAGES[incomingImage]}")`,
                  }}
                />
              )}

              <div className="ams-hero-shade" />

            </div>

            {/* HERO TEXT */}

            <div className="ams-hero-center">

              <div className="ams-hero-welcome">
                <span />
                WELCOME TO AMS HOSPITAL
                <span />
              </div>

              <h1>
                Advanced Healthcare for a{" "}
                <span>Healthier Tomorrow</span>
              </h1>

              <div className="ams-heading-underline" />

            </div>

            {/* SEARCH BAR */}

            <form
              className="ams-hero-search"
              onSubmit={handleSearch}
            >

              <div className="ams-search-field">
                <Search size={27} />

                <input
                  type="search"
                  placeholder="Search for doctors, specialities, treatments, tests or health packages..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Search healthcare services"
                />
              </div>

              <div className="ams-search-location">
                <MapPin size={22} />

                <select
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  aria-label="Select location"
                >
                  <option>Guwahati, Assam</option>
                  <option>Other Locations</option>
                </select>

                <ChevronDown size={14} />
              </div>

              <button type="submit" className="ams-search-button">
                Search
                <ArrowRight size={19} />
              </button>

            </form>

          </section>

          <section className='quick-access'>
            <Link className='quick-links' to={'/health-packages'}>
              <div className="icon-wrapper">
                <ShieldPlus className="quick-icon" />
              </div>
              <span className='quick-text'>Healh Insurance</span>
              <span className='quick-arrow'>→</span>
            </Link>
            <Link className='quick-links' to={'/book-appointment'}>
              <div className="icon-wrapper">
                <CalendarDays className="quick-icon" />
              </div>
              <span className='quick-text'>Book Appointment </span>
              <span className='quick-arrow'>→</span>
            </Link>
            <Link className='quick-links' to={'/lab-tests'}>
              <div className="icon-wrapper">
                <FlaskConical className="quick-icon" />
              </div>
              <span className='quick-text'>Lab Reports</span>
              <span className='quick-arrow'>→</span>
            </Link>
            <Link className='quick-links' to={'/pharmacy'}>
              <div className="icon-wrapper">
                <Pill className="quick-icon" />
              </div>
              <span className='quick-text'>Order Medicines</span>
              <span className='quick-arrow'>→</span>
            </Link>
          </section>

          <section className='exp'>
            <div className='exp-header'>
              <h1>Areas of Specialties</h1>
              <span>Leading specialists providing advanced care for every stage of your health journey</span>
            </div>

            <div className='exp-body'>
              <div className="exp-grid">
                {departments.map((department) => (
                  <Department
                    key={department.id}
                    department={department}
                    onClick={(dept) => console.log(dept)}
                  />
                ))}
              </div>
            </div>

            <div className='exp-footer'>
              <Link to={'/book-appointment'}>
                <button className="exp-all-btn">
                  <span>View All Specialities →</span>
                </button>
              </Link>
            </div>


          </section>

          <section className="advertisement">
            <div className="top-showcase">
              <div className="bottom-description">
                <h2>
                  Healthcare That Puts Patients First.
                </h2>

                <div className="typewriter-box">

                  <p>
                    Delivering world-class healthcare through innovation, expertise, and compassion. HMS Hospital brings together experienced medical professionals, state-of-the-art facilities, and patient-centered care to help individuals and families achieve better health outcomes every day.
                  </p>

                </div>
              </div>

              <div>
                <div className="advertisement-image">
                  <img src={medicalTeam} alt="Medical Team" />
                </div>

              </div>
            </div>
          </section>
        </>
        {/* )} */}
      </PublicHome>
    </>
  )
}

export default HomePage;