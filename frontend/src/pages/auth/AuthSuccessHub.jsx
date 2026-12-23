import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    Pill,
    FlaskConical,
    Globe,
    ShieldPlus,
    ArrowUpRight,
    Check,
} from "lucide-react";

import "../../styles/Auth/auth-success-hub.css";

const NAV_ITEMS = [
    {
        id: "dashboard",
        title: "Patient Dashboard",
        subtitle: "Your healthcare workspace",
        icon: LayoutDashboard,
        position: "top",
        path: "/patient",
    },
    {
        id: "pharmacy",
        title: "Pharmacy",
        subtitle: "Medicines & healthcare",
        icon: Pill,
        position: "right",
        path: "/pharmacy",
    },
    {
        id: "laboratory",
        title: "Laboratory",
        subtitle: "Tests & diagnostics",
        icon: FlaskConical,
        position: "bottom",
        path: null,
    },
    {
        id: "public",
        title: "Public Portal",
        subtitle: "Explore AMS services",
        icon: Globe,
        position: "left",
        path: "/",
    },
];

const EASING = {
    smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
    morph: "cubic-bezier(0.76, 0, 0.24, 1)",
};

export default function AuthSuccessHub({ onSelectDestination }) {
    const navigate = useNavigate();

    const [phase, setPhase] = useState("success");
    const [selectedItem, setSelectedItem] = useState(null);
    const [cardTransition, setCardTransition] = useState(null);

    const cardRefs = useRef({});
    const selectedCardRef = useRef(null);

    const timersRef = useRef([]);
    const animationsRef = useRef([]);

    const isMountedRef = useRef(true);

    // ==========================================
    // TIMER CLEANUP
    // ==========================================

    const addTimer = (callback, delay) => {
        const timer = setTimeout(callback, delay);

        timersRef.current.push(timer);

        return timer;
    };

    useEffect(() => {
        isMountedRef.current = true;

        return () => {
            isMountedRef.current = false;

            timersRef.current.forEach(clearTimeout);

            animationsRef.current.forEach((animation) => {
                animation.cancel();
            });
        };
    }, []);


    useEffect(() => {
        if (phase !== "success") return;

        const timer = setTimeout(() => {
            setPhase("hub");
        }, 1350);

        return () => clearTimeout(timer);
    }, [phase]);

    useEffect(() => {
        if (
            !cardTransition ||
            !selectedCardRef.current ||
            !selectedItem
        ) {
            return;
        }

        const element = selectedCardRef.current;

        const iconElement = element.querySelector(
            ".auth-transition-icon"
        );

        const infoElement = element.querySelector(
            ".auth-transition-info"
        );

        const startRect = cardTransition.startRect;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let centreAnimation;
        let morphAnimation;
        let iconAnimation;
        let infoAnimation;

        const runTransition = async () => {
            try {
                if (reducedMotion) {
                    navigate(selectedItem.path);
                    return;
                }

                const viewportWidth = window.innerWidth;
                const viewportHeight = window.innerHeight;

                // ----------------------------------
                // STAGE 1: MOVE CARD TO CENTRE
                // ----------------------------------

                const centreWidth = Math.min(
                    410,
                    viewportWidth * 0.86
                );

                const centreHeight = 150;

                const centreLeft =
                    (viewportWidth - centreWidth) / 2;

                const centreTop =
                    (viewportHeight - centreHeight) / 2;

                centreAnimation = element.animate(
                    [
                        {
                            left: `${startRect.left}px`,
                            top: `${startRect.top}px`,
                            width: `${startRect.width}px`,
                            height: `${startRect.height}px`,
                            borderRadius: "17px",
                        },
                        {
                            left: `${centreLeft}px`,
                            top: `${centreTop}px`,
                            width: `${centreWidth}px`,
                            height: `${centreHeight}px`,
                            borderRadius: "25px",
                        },
                    ],
                    {
                        duration: 850,
                        easing: EASING.smooth,
                        fill: "forwards",
                    }
                );

                animationsRef.current.push(centreAnimation);

                await centreAnimation.finished;

                if (!isMountedRef.current) return;

                // ----------------------------------
                // STAGE 2: FULL PAGE MORPH
                // ----------------------------------

                infoAnimation = infoElement.animate(
                    [
                        {
                            opacity: 1,
                            transform: "translateX(0)",
                        },
                        {
                            opacity: 0,
                            transform: "translateX(12px)",
                        },
                    ],
                    {
                        duration: 320,
                        easing: EASING.smooth,
                        fill: "forwards",
                    }
                );

                iconAnimation = iconElement.animate(
                    [
                        {
                            left: "18px",
                            top: "50%",
                            width: "54px",
                            height: "54px",
                            transform: "translateY(-50%) scale(1)",
                        },
                        {
                            left: "calc(50% - 48px)",
                            top: "50%",
                            width: "96px",
                            height: "96px",
                            transform: "translateY(-50%) scale(1)",
                        },
                    ],
                    {
                        duration: 950,
                        easing: EASING.smooth,
                        fill: "forwards",
                    }
                );

                morphAnimation = element.animate(
                    [
                        {
                            left: `${centreLeft}px`,
                            top: `${centreTop}px`,
                            width: `${centreWidth}px`,
                            height: `${centreHeight}px`,
                            borderRadius: "25px",
                            backgroundColor: "rgba(255,255,255,0.98)",
                            borderColor: "rgba(8,121,197,0.28)",
                            boxShadow:
                                "0 18px 55px rgba(8,75,125,0.20)",
                        },
                        {
                            left: "0px",
                            top: "0px",
                            width: `${viewportWidth}px`,
                            height: `${viewportHeight}px`,
                            borderRadius: "0px",
                            backgroundColor: "#0879c5",
                            borderColor: "rgba(8,121,197,0)",
                            boxShadow: "0 0 0 rgba(0,0,0,0)",
                        },
                    ],
                    {
                        duration: 1050,
                        easing: EASING.morph,
                        fill: "forwards",
                    }
                );

                animationsRef.current.push(
                    infoAnimation,
                    iconAnimation,
                    morphAnimation
                );

                await morphAnimation.finished;

                if (!isMountedRef.current) return;

                // ----------------------------------
                // STAGE 3: VISUAL HOLD
                // ----------------------------------

                await new Promise((resolve) => {
                    addTimer(resolve, 280);
                });

                if (!isMountedRef.current) return;

                // ----------------------------------
                // STAGE 4: DESTINATION
                // ----------------------------------

                navigate(selectedItem.path);

            } catch (error) {
                if (error?.name !== "AbortError") {
                    console.error(
                        "AMS navigation transition error:",
                        error
                    );
                }
            }
        };

        runTransition();

        return () => {
            centreAnimation?.cancel();
            morphAnimation?.cancel();
            iconAnimation?.cancel();
            infoAnimation?.cancel();
        };

    }, [cardTransition, selectedItem, navigate]);

    const handleDestination = (item) => {
        if (phase !== "hub" || selectedItem) return;

        if (!item.path) {
            console.warn(
                `${item.title} route is not implemented yet.`
            );

            return;
        }

        const cardElement = cardRefs.current[item.id];

        if (!cardElement) return;

        const rect = cardElement.getBoundingClientRect();

        const startRect = {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
        };

        setSelectedItem(item);
        setPhase("transition");

        setCardTransition({
            startRect,
        });

        onSelectDestination?.(item);
    };

    // ==========================================
    // RENDER
    // ==========================================

    return (
        <main className={`auth-success-hub auth-hub-${phase}`}>

            {/* BACKGROUND */}

            <div className="auth-hub-background" />

            <div className="auth-hub-decoration auth-hub-decoration-one" />

            <div className="auth-hub-decoration auth-hub-decoration-two" />


            {/* SUCCESS INTRO */}

            <section className="auth-success-intro">

                <div className="auth-success-check">
                    <Check size={43} strokeWidth={2.5} />
                </div>

                <span className="auth-success-brand">
                    AMS HOSPITAL
                </span>

                <h1>
                    Authentication Successful
                </h1>

                <p>
                    Preparing your AMS experience...
                </p>

                <div className="auth-success-progress">
                    <span />
                </div>

            </section>


            {/* NAVIGATION HUB */}

            <section className="auth-hub-content">

                <header className="auth-hub-heading">

                    <span>WELCOME TO AMS</span>

                    <h1>
                        Everything, <strong>Connected.</strong>
                    </h1>

                    <p>
                        One place for your healthcare journey.
                        <br />
                        Choose where you would like to go.
                    </p>

                </header>


                <div className="auth-hub-stage">

                    {/* ORBITS */}

                    <div className="auth-hub-orbit auth-hub-orbit-one" />

                    <div className="auth-hub-orbit auth-hub-orbit-two" />


                    {/* CONNECTORS */}

                    <div className="auth-hub-connector auth-hub-connector-top" />

                    <div className="auth-hub-connector auth-hub-connector-right" />

                    <div className="auth-hub-connector auth-hub-connector-bottom" />

                    <div className="auth-hub-connector auth-hub-connector-left" />


                    {/* CENTRAL AMS IDENTITY */}

                    <div className="auth-hub-center">

                        <div className="auth-hub-center-glow" />

                        <div className="auth-hub-logo">
                            <ShieldPlus
                                size={43}
                                strokeWidth={1.6}
                            />
                        </div>

                        <span>AMS</span>

                        <small>
                            YOUR HEALTHCARE PARTNER
                        </small>

                    </div>


                    {/* NAVIGATION CARDS */}

                    {NAV_ITEMS.map((item, index) => {

                        const Icon = item.icon;

                        return (
                            <button
                                type="button"
                                key={item.id}
                                ref={(element) => {
                                    cardRefs.current[item.id] = element;
                                }}
                                className={`
                                    auth-hub-card
                                    auth-hub-card-${item.position}
                                    ${selectedItem?.id === item.id
                                        ? "is-selected"
                                        : ""}
                                    ${selectedItem &&
                                        selectedItem.id !== item.id
                                        ? "is-muted"
                                        : ""}
                                `}
                                style={{
                                    "--card-index": index,
                                }}
                                onClick={() => handleDestination(item)}
                                disabled={
                                    phase !== "hub" ||
                                    !!selectedItem ||
                                    !item.path
                                }
                                aria-label={`Open ${item.title}`}
                            >

                                <div className="auth-hub-card-icon">
                                    <Icon
                                        size={25}
                                        strokeWidth={1.8}
                                    />
                                </div>

                                <div className="auth-hub-card-info">

                                    <h3>{item.title}</h3>

                                    <p>{item.subtitle}</p>

                                </div>

                                <ArrowUpRight
                                    className="auth-hub-card-arrow"
                                    size={19}
                                />

                            </button>
                        );
                    })}

                </div>

            </section>


            {/* FLOATING SELECTED CARD */}

            {cardTransition && selectedItem && (

                <div
                    ref={selectedCardRef}
                    className="auth-hub-selected-transition-card"
                    style={{
                        left: cardTransition.startRect.left,
                        top: cardTransition.startRect.top,
                        width: cardTransition.startRect.width,
                        height: cardTransition.startRect.height,
                    }}
                    aria-hidden="true"
                >

                    <div className="auth-transition-icon">

                        {(() => {
                            const SelectedIcon = selectedItem.icon;

                            return (
                                <SelectedIcon
                                    size={29}
                                    strokeWidth={1.8}
                                />
                            );
                        })()}

                    </div>

                    <div className="auth-transition-info">

                        <h3>{selectedItem.title}</h3>

                        <p>{selectedItem.subtitle}</p>

                    </div>

                </div>

            )}

        </main>
    );
}