import React, { useState, useEffect, useRef } from "react";

const Footer = () => {
    const [visible, setVisible] = useState(false);
    const footerRef = useRef();

    // Scroll observer for fade-in animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(footerRef.current);
                }
            },
            { threshold: 0.3 }
        );

        if (footerRef.current) observer.observe(footerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <footer ref={footerRef} style={styles.footer}>
            {/* Quote */}
            <p style={{ ...styles.quote, ...styles.animate(visible) }}>
                "Code is like humor. When you have to explain it, it’s bad." –
                <span style={styles.author}> Cory House</span>
            </p>

            {/* Copyright */}
            <p style={{ ...styles.text, ...styles.animate(visible, 0.2) }}>
                © 2026. All rights reserved.
            </p>
        </footer>
    );
};

const styles = {
    footer: {
        background: "linear-gradient(90deg, rgb(202, 62, 200), rgb(202, 62, 200))", // purple gradient
        color: "#fff",
        padding: "25px 20px",
        textAlign: "center",
        boxShadow: "0 -5px 10px rgba(0,0,0,0.2)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },

    quote: {
        color: "#fffae5", // light yellow
        fontStyle: "italic",
        margin: "0 0 10px 0",
        fontSize: "16px",
        maxWidth: "700px",
        marginLeft: "auto",
        marginRight: "auto",
        transition: "all 1s ease",
    },

    author: {
        color: "#fff", // bold white for author
        fontWeight: "bold",
        marginLeft: "5px",
    },

    text: {
        margin: "0",
        fontSize: "14px",
        fontWeight: "500",
        opacity: 0.9,
        transition: "all 1s ease",
    },

    // Scroll animation function
    animate: (visible, delay = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(30px)",
        transition: `all 0.8s ease ${delay}s`,
    }),
};

export default Footer;