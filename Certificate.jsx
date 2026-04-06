import React, { useEffect, useState, useRef } from "react";

const certificatesData = [
    {
        title: "Programming in Java",
        issuer: "SWAYAM NPTEL",
        description: "I got Elite in Programming Java course.",
        icon: "☕"
    },
    {
        title: "Communication Skills Training",
        issuer: "Infosys",
        description: "Completed professional communication skills training program.",
        icon: "💬"
    }
];

const Certificate = () => {
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef();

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
        <section ref={sectionRef} id="certificates" style={styles.section}>
            <h2 style={{ ...styles.heading, ...styles.animate(visible, 0) }}>Certificates</h2>
            <p style={{ ...styles.subtitle, ...styles.animate(visible, 0.1) }}>
                My completed courses and trainings
            </p>

            <div style={styles.container}>
                {certificatesData.map((cert, index) => (
                    <div
                        key={index}
                        style={{
                            ...styles.card,
                            ...styles.animate(visible, 0.2 + index * 0.2)
                        }}
                    >
                        <div style={styles.iconBox}>{cert.icon}</div>
                        <h3 style={styles.title}>{cert.title}</h3>
                        <h4 style={styles.issuer}>{cert.issuer}</h4>
                        <p style={styles.description}>{cert.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

const styles = {
    section: {
        padding: "80px 20px",
        background: "Lavenderblush",
        textAlign: "center"
    },
    heading: {
        fontSize: "34px",
        color: "rgb(202, 62, 200)",
        marginBottom: "10px",
        display: "inline-block",
        paddingBottom: "5px",
        transition: "all 0.8s ease"
    },
    subtitle: {
        fontSize: "18px",
        color: "#333",
        marginBottom: "40px",
        transition: "all 0.8s ease"
    },
    container: {
        display: "flex",
        flexDirection: "row", // horizontal
        flexWrap: "nowrap",
        justifyContent: "center",
        gap: "25px",
        overflowX: "auto",
        paddingBottom: "10px",
        scrollSnapType: "x mandatory"
    },
    card: {
        minWidth: "320px",
        maxWidth: "350px",
        flex: "0 0 auto",
        scrollSnapAlign: "start",
        background: "Lavenderblush",
        borderRadius: "12px",
        padding: "25px",
        textAlign: "center",
        boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        cursor: "pointer"
    },
    iconBox: {
        width: "40px",
        height: "40px",
        borderRadius: "8px",
        background: "rgb(202, 62, 200)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "20px",
        margin: "0 auto 10px"
    },
    title: {
        fontSize: "18px",
        color: "rgb(202, 62, 200)",
        marginBottom: "5px"
    },
    issuer: {
        fontSize: "16px",
        color: "#333",
        marginBottom: "10px"
    },
    description: {
        fontSize: "14px",
        color: "#555",
        lineHeight: "1.5"
    },
    animate: (visible, delay = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px) scale(1)" : "translateY(30px) scale(0.95)",
        transition: `all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) ${delay}s`
    })
};

export default Certificate;