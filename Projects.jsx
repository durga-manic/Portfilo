import React, { useState, useEffect, useRef } from "react";

// Project title icons
const projectIcons = {
    "Food Feedback via Emotion Detection": "🍔",
    "AI-Based Early Cancer Detection System": "🩺",
    "Business Sustainability (ESG Tracker)": "🌱"
};

// Tech icons
const techIcons = {
    "Python": "🐍",
    "Machine Learning": "🤖",
    "OpenCV": "📷",
    "CNN": "🧠",
    "TensorFlow": "⚡",
    "Java": "☕",
    "React": "⚛️",
    "MySQL": "🗄️",
    "VS Code": "🖥️",
    "HTML": "📄",
    "CSS": "🎨",
    "JavaScript": "✨",
    "Git": "🔧",
    "Power BI": "📊"
};

const Projects = () => {
    const [activeTech, setActiveTech] = useState("");
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef();

    const projectData = [
        {
            title: "Food Feedback via Emotion Detection",
            description:
                "Analyzes customer emotions using facial recognition and ML to improve food quality.",
            tech: ["Python", "Machine Learning", "OpenCV"]
        },
        {
            title: "AI-Based Early Cancer Detection System",
            description:
                "Detects cancer early using deep learning on medical images.",
            tech: ["Python", "CNN", "TensorFlow"]
        },
        {
            title: "Business Sustainability (ESG Tracker)",
            description:
                "Web-based ESG tracker for monitoring Environmental, Social, and Governance metrics.",
            tech: ["Java", "React", "MySQL", "VS Code"]
        }
    ];

    // Scroll observer for animation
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

    return (
        <section ref={sectionRef} id="projects" style={styles.section}>
            <h2 style={{ ...styles.heading, ...styles.animate(visible, 0) }}>My Projects</h2>

            <div style={styles.container}>
                {projectData.map((project, index) => (
                    <div
                        key={index}
                        style={{
                            ...styles.card,
                            ...styles.animate(visible, 0.2 + index * 0.2)
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "scale(1.03)";
                            e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.2)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                            e.currentTarget.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
                        }}
                    >

                        {/* Title with Icon Box */}
                        <div style={styles.titleContainer}>
                            <div style={styles.iconBox}>
                                {projectIcons[project.title] || "💻"}
                            </div>
                            <h3 style={styles.title}>{project.title}</h3>
                        </div>

                        <p style={styles.description}>{project.description}</p>

                        <div style={styles.techContainer}>
                            {project.tech.map((item, i) => (
                                <div
                                    key={i}
                                    onClick={() => setActiveTech(item)}
                                    style={activeTech === item ? styles.techActive : styles.tech}
                                    title={item}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "scale(1.05)";
                                        e.currentTarget.style.boxShadow = "0 4px 10px #28adbb80";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = activeTech === item ? "scale(1.1)" : "scale(1)";
                                        e.currentTarget.style.boxShadow = activeTech === item ? "0 4px 15px rgba(255,126,0,0.5)" : "0 2px 5px rgba(0,0,0,0.2)";
                                    }}
                                >
                                    <span style={{ marginRight: "5px" }}>{techIcons[item] || "💻"}</span>
                                    {item}
                                </div>
                            ))}
                        </div>

                    </div>
                ))}
            </div>
        </section>
    );
};

const styles = {
    section: {
        padding: "80px 20px",
        background: "LavenderBlush",
        textAlign: "center"
    },
    heading: {
        fontSize: "34px",
        color: "rgb(202, 62, 200)",
        marginBottom: "40px",
        display: "inline-block",
        
        paddingBottom: "5px",
        transition: "all 0.8s ease"
    },
    container: {
        display: "flex",
        flexDirection: "row",
        gap: "25px",
        overflowX: "auto",
        paddingBottom: "10px",
        scrollSnapType: "x mandatory"
    },
    card: {
        minWidth: "300px",
        maxWidth: "350px",
        flex: "0 0 auto",
        scrollSnapAlign: "start",
        padding: "25px",
        borderRadius: "12px",
        background: "LavenderBlush",
        boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
        textAlign: "left",
        transition: "all 0.3s ease",
        cursor: "pointer"
    },
    titleContainer: {
        display: "flex",
        alignItems: "center",
        marginBottom: "10px"
    },
    iconBox: {
        width: "40px",
        height: "40px",
        borderRadius: "8px",
        background: "rgb(202, 62, 200)",
        color: "LavenderBlush",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "20px",
        marginRight: "10px",
        flexShrink: 0
    },
    title: {
        fontSize: "18px",
        color: "rgb(202, 62, 200)",
        margin: 0
    },
    description: {
        fontSize: "16px",
        color: "#333",
        marginBottom: "15px",
        lineHeight: "1.6"
    },
    techContainer: {
        display: "flex",
        flexWrap: "wrap",
        gap: "10px"
    },
    tech: {
        display: "flex",
        alignItems: "center",
        background: "rgb(202, 62, 200)",
        color: "LavenderBlush",
        padding: "6px 12px",
        borderRadius: "20px",
        fontSize: "13px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: "0 2px 5px rgba(27, 64, 96, 0.2)"
    },
    techActive: {
        display: "flex",
        alignItems: "center",
        background: "LavenderBlush",
        color: "#0f0c0a",
        background: "rgb(202, 62, 200)",
        
        background: "rgb(202, 62, 200)",
        border: "2px solid rgb(202,62,200)",
        padding: "6px 12px",
        borderRadius: "20px",
        fontSize: "13px",
        transform: "scale(1.1)",
        transition: "all 0.3s ease",
        boxShadow: "0 4px 15px hsla(240, 100%, 50%, 0.50)"
    },
    animate: (visible, delay = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px) scale(1)" : "translateY(30px) scale(0.95)",
        transition: `all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) ${delay}s`
    })
};

export default Projects;