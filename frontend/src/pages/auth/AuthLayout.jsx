import React, { useEffect, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, LogIn, UserRoundPlus } from "lucide-react";

import "../../styles/Auth/auth-layout.css";
import AuthSuccessHub from "./AuthSuccessHub";

const TRANSITION_DURATION = 550; // blue panel covers the container
const REVEAL_DELAY = 80; // pause before revealing the new page
const COVER_DURATION = 680; // blue panel expands after patient login

const STAFF_ROUTES = {
    ADMIN: "/admin",
    DOCTOR: "/doc",
    RECEPTIONIST: "/receptionist",
};

// Everything that differs between the login and register panel.
const PANEL_CONTENT = {
    login: {
        Icon: LogIn,
        lines: [
            "Glad to see you back with us !!",
            "Sign in to continue where you left off in AMS.",
        ],
        prompt: "New to AMS Hospital ?",
        label: "Create an account",
        target: "/register",
        Arrow: ArrowRight,
        arrowFirst: false,
    },
    signup: {
        Icon: UserRoundPlus,
        lines: [
            "Your Journey in AMS Starts Here !",
            "Register today and discover a more convenient way to stay connected.",
        ],
        prompt: "Already have an account in AMS ?",
        label: "Sign In",
        target: "/login",
        Arrow: ArrowLeft,
        arrowFirst: true,
    },
};

export default function AuthLayout() {
    const location = useLocation();
    const navigate = useNavigate();

    const [isTransitioning, setIsTransitioning] = useState(false);
    const [coverExpanded, setCoverExpanded] = useState(false);
    const [showHub, setShowHub] = useState(false);

    const timers = useRef([]);

    const isSignup = location.pathname === "/register";
    const { Icon, lines, prompt, label, target, Arrow, arrowFirst } =
        PANEL_CONTENT[isSignup ? "signup" : "login"];

    // Tracked timeout, cleared on unmount.
    const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

    useEffect(() => () => timers.current.forEach(clearTimeout), []);

    // LoginPage calls this only after the backend has validated credentials
    // and the token/role have been stored.
    const completeAuthentication = (role) => {
        const normalizedRole = String(role || "").toUpperCase();

        if (normalizedRole !== "PATIENT") {
            const destination = STAFF_ROUTES[normalizedRole];
            if (destination) navigate(destination, { replace: true });
            else console.error("Unsupported account role:", role);
            return;
        }

        // Cover the whole container with the blue panel, then show success + hub.
        setCoverExpanded(true);
        later(() => setShowHub(true), COVER_DURATION);
    };

    // Expand blue panel -> change page behind it -> reveal.
    const transitionTo = (path) => {
        if (isTransitioning || path === location.pathname) return;

        setIsTransitioning(true);

        later(() => {
            navigate(path);
            later(() => setIsTransitioning(false), REVEAL_DELAY);
        }, TRANSITION_DURATION);
    };

    // Intercept /login and /register links rendered inside the form.
    const handleAuthNavigation = (e) => {
        const href = e.target.closest("a")?.getAttribute("href");

        if (href !== "/login" && href !== "/register") return;

        e.preventDefault();
        transitionTo(href);
    };

    const containerClass = [
        "auth-container",
        isSignup ? "signup" : "login",
        isTransitioning && "is-transitioning",
        coverExpanded && "is-auth-cover-expanded",
        showHub && "has-auth-experience",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <main className="auth-layout">
            <div className="auth-bg-shape auth-bg-shape-one" />
            <div className="auth-bg-shape auth-bg-shape-two" />

            <section className={containerClass} onClickCapture={handleAuthNavigation}>
                {/* FORM AREA */}
                <div className="auth-form-area">
                    <div className="auth-form-content">
                        <Outlet context={{ completeAuthentication }} />
                    </div>
                </div>

                {/* ANIMATED BLUE PANEL */}
                <section className="auth-blue-panel">
                    <div className="auth-panel-circle auth-panel-circle-one" />
                    <div className="auth-panel-circle auth-panel-circle-two" />

                    <div className="auth-panel-content" key={isSignup ? "signup" : "login"}>
                        <div className="patient-card-brand">
                            <div className="patient-card-logo">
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
                            </div>

                            <h2>
                                <span>AMS</span> Hospital
                            </h2>

                            <p>Care • Compassion • Excellence</p>
                        </div>

                        <div className="auth-brand-login">
                            <div className="auth-brand-divider">
                                <span />
                                <div className="auth-brand-lock">
                                    <Icon size={22} strokeWidth={2.2} />
                                </div>
                                <span />
                            </div>
                        </div>

                        <div className="auth-panel-heading">
                            <p>
                                {lines[0]}
                                <br />
                                {lines[1]}
                            </p>
                        </div>

                        <div className="auth-panel-action">
                            <p>{prompt}</p>

                            <button
                                type="button"
                                onClick={() => transitionTo(target)}
                                className="auth-panel-button"
                                disabled={isTransitioning}
                            >
                                {arrowFirst && <Arrow size={18} />}
                                {label}
                                {!arrowFirst && <Arrow size={18} />}
                            </button>
                        </div>
                    </div>
                </section>

                {/* SUCCESS + HUB INSIDE THE EXPANDED BLUE PANEL */}
                {showHub && (
                    <div className="auth-experience-content">
                        <AuthSuccessHub />
                    </div>
                )}
            </section>

            <footer className="auth-layout-footer">
                © 2026 AMS Hospital. All rights reserved.
            </footer>
        </main>
    );
}