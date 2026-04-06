import React, { useState, useEffect, useRef } from "react";

const About = () => {
    const [visibleParagraphs, setVisibleParagraphs] = useState([]);
    const [showBox, setShowBox] = useState(false);
    const containerRef = useRef();

    // Unique paragraphs about leadership, activities, interests
    const paragraphs = [
        "I'm Durga Devi, a passionate Full Stack Developer focused on building modern web applications.",
        "I possess strong leadership skills, having led teams in academic projects and coding competitions.",
        "I actively participate in community activities and tech events to share knowledge and learn from peers.",
        "I am passionate about exploring new technologies, AI, and web development, and enjoy problem-solving challenges."
    ];

    // Fade in paragraphs one by one
    useEffect(() => {
        let timers = [];
        paragraphs.forEach((_, index) => {
            timers.push(
                setTimeout(() => {
                    setVisibleParagraphs((prev) => [...prev, index]);
                    if (index === paragraphs.length - 1) {
                        setTimeout(() => setShowBox(true), 500);
                    }
                }, index * 600) // 600ms delay between paragraphs
            );
        });

        return () => timers.forEach((t) => clearTimeout(t));
    }, []);

    const styles = {
        section: { background: "LavenderBlush", padding: "80px 20px" },
        container: { maxWidth: "1100px", margin: "auto", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" },
        text: { flex: 1 },
        heading: { fontSize: "34px", marginBottom: "20px", color: "rgb(202, 62, 200)", display: "flex", alignItems: "center", gap: "10px" },
        paragraph: (visible) => ({
            fontSize: "18px",
            lineHeight: "1.6",
            marginBottom: "15px",
            color: "#333",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0px)" : "translateY(20px)",
            transition: "all 0.6s ease"
        }),
        highlight: { color: "rgb(202, 62, 200)", fontWeight: "bold" },
        box: (visible) => ({
            flex: 1,
            background: "rgb(202, 62, 200)",
            color: "LavenderBlush",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0px)" : "translateY(20px)",
            transition: "all 0.8s ease"
        }),
        boxTitle: { marginBottom: "15px" },
        list: { listStyle: "none", padding: 0 },
        listItem: { marginBottom: "10px", fontSize: "16px" }
    };

    return (
        <section id="about" style={styles.section}>
            <div style={styles.container} ref={containerRef}>

                {/* LEFT SIDE */}
                <div style={styles.text}>
                    <h2 style={styles.heading}>
                        <span style={{ fontSize: "36px" }}>🧑‍💻</span> About Me
                    </h2>

                    {paragraphs.map((text, index) => (
                        <p key={index} style={styles.paragraph(visibleParagraphs.includes(index))}>
                            {text}
                        </p>
                    ))}
                </div>

                {/* RIGHT SIDE */}
                <div style={styles.box(showBox)}>
                    <h3 style={styles.boxTitle}>Quick Info</h3>
                    <ul style={styles.list}>
                        <li style={styles.listItem}>🎓 B.Tech.Computer Science And Business Systems(2026)- Anna University</li>
                        <li style={styles.listItem}>💻 Full Stack Developer</li>
                        <li style={styles.listItem}>📍 Coimbatore, India</li>
                        <li style={styles.listItem}>📧 ddurgadhandapani@gmail.com</li>
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default About;