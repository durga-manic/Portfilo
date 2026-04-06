import React, { useState, useEffect, useRef } from "react";
import profile from "../assets/DurgaPhoto.png";

const Hero = () => {
    const [active, setActive] = useState("projects");
    const [visible, setVisible] = useState(false);
    const [typedText, setTypedText] = useState("");
    const sectionRef = useRef();
    const hasTyped = useRef(false);

    const fullText = "Full Stack Developer";

    // Scroll animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(sectionRef.current);
                }
            },
            { threshold: 0.3 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    // Typing effect once
    useEffect(() => {
        if (!visible || hasTyped.current) return;
        hasTyped.current = true;

        let index = 0;
        const interval = setInterval(() => {
            setTypedText(fullText.slice(0, index + 1));
            index++;
            if (index === fullText.length) clearInterval(interval);
        }, 80);

        return () => clearInterval(interval);
    }, [visible]);

    return (
        <section ref={sectionRef} style={styles.hero}>
            <div style={styles.container}>
                {/* LEFT TEXT */}
                <div style={styles.left}>
                    <h1 style={styles.animate(visible, 0.2, "left")}>
                        Hi, I'm Durga Devi 👋
                    </h1>

                    <h2 style={styles.subtitle}>{typedText}</h2>

                    <p style={styles.animate(visible, 0.8, "left")}>
                        I build modern web applications using React & Java
                    </p>

                    <div style={styles.animate(visible, 1.1, "left")}>
                        <a href="#projects" style={styles.link}>
                            <button
                                onClick={() => setActive("projects")}
                                style={
                                    active === "projects"
                                        ? styles.activeBtn
                                        : styles.inactiveBtn
                                }
                            >
                                View Projects
                            </button>
                        </a>

                        <a href="#contact" style={styles.link}>
                            <button
                                onClick={() => setActive("contact")}
                                style={
                                    active === "contact"
                                        ? styles.activeBtn
                                        : styles.inactiveBtn
                                }
                            >
                                Contact Me
                            </button>
                        </a>
                    </div>
                </div>

                {/* RIGHT IMAGE */}
                <div style={styles.right}>
                    <img
                        src={profile}
                        alt="profile"
                        style={styles.profileImage(visible)}
                    />
                </div>
            </div>
        </section>
    );
};

const styles = {
    hero: {
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "20px",
        backgroundColor: "rgb(202, 62, 200)", // 🔥 full orange background
        overflow: "hidden",
    },

    container: {
        width: "100%",
        maxWidth: "1100px",
        margin: "auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
    },

    left: { flex: 1 },
    right: { flex: 1, display: "flex", justifyContent: "flex-end" },

    // Text animation
    animate: (visible, delay, direction) => ({
        opacity: visible ? 1 : 0,
        transform: visible
            ? "translateX(0)"
            : direction === "left"
                ? "translateX(-40px)"
                : "translateX(40px)",
        transition: `all 0.8s ease ${delay}s`,
    }),

    // 🔥 Unique profile animation: float + rotate
    profileImage: (visible) => ({
        width: "260px",
        height: "260px",
        borderRadius: "50%",
        objectFit: "cover",
        border: "5px solid #fff",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) rotate(0deg)" : "translateY(40px)",
        animation: visible ? "floatRotate 6s ease-in-out infinite" : "none",
        transition: "all 1s ease 0.5s",
    }),

    subtitle: {
        fontSize: "30px",
        color: "#fff",
        display: "inline-block",
        padding: "6px 16px",
        borderRadius: "6px",
        marginBottom: "15px",
        fontWeight: "bold",
        minHeight: "40px",
    },

    activeBtn: {
        background: "#fff",
        color: "rgb(202, 62, 200)",
        border: "2px solid #fff",
        padding: "10px 20px",
        marginRight: "10px",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold",
    },

    inactiveBtn: {
        background: "lavender",
        color: "#fff",
        border: "none",
        padding: "10px 20px",
        marginRight: "10px",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold",
    },

    link: { textDecoration: "none" },
};

export default Hero;