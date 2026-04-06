import React, { useState, useEffect, useRef } from "react";

const Contact = () => {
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

    const links = [
        {
            icon: "📧",
            text: "ddurgadhandapani@gmail.com",
            href: "mailto:ddurgadhandapani@gmail.com"
        },
        {
            icon: "📞",
            text: "9789495463",
            href: "tel:+919789495463"
        },
        {
            icon: "💼",
            text: "LinkedIn",
            href: "https://www.linkedin.com/in/durga-dhandapani-a64a70272"
        },
        {
            icon: "🐙",
            text: "GitHub",
            href: "https://github.com/durga-manic"
        }
    ];

    return (
        <section ref={sectionRef} id="contact" style={styles.section}>
            <h2 style={{ ...styles.title, ...styles.animate(visible, 0) }}>Contact Me</h2>
            <p style={{ ...styles.text, ...styles.animate(visible, 0.1) }}>
                Feel free to reach out via any platform below!
            </p>

            <div style={styles.contactList}>
                {links.map((link, index) => (
                    <a
                        key={index}
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : "_self"}
                        rel="noopener noreferrer"
                        style={{
                            ...styles.contactBox,
                            ...styles.animate(visible, 0.2 + index * 0.2)
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "scale(1.05)";
                            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.2)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                            e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
                        }}
                    >
                        <span style={styles.icon}>{link.icon}</span>
                        <span>{link.text}</span>
                    </a>
                ))}
            </div>
        </section>
    );
};

const styles = {
    section: {
        padding: "80px 20px",
        textAlign: "center",
        background: "Lavenderblush"
    },
    title: {
        fontSize: "36px",
        marginBottom: "20px",
        color: "rgb(202, 62, 200)",
        transition: "all 0.8s ease"
    },
    text: {
        fontSize: "18px",
        marginBottom: "40px",
        color: "rgb(202, 62, 200)",
        transition: "all 0.8s ease"
    },
    contactList: {
        display: "flex",
        justifyContent: "center",
        gap: "25px",
        overflowX: "auto",
        paddingBottom: "10px"
    },
    contactBox: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        background: "Lavenderblush",
        padding: "15px 25px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        color: "rgb(202, 62, 200)",
        fontSize: "18px",
        fontWeight: "bold",
        textDecoration: "none",
        cursor: "pointer",
        flex: "0 0 auto",
        minWidth: "250px",
        transition: "all 0.3s ease"
    },
    icon: {
        fontSize: "22px"
    },
    animate: (visible, delay = 0) => ({
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px) scale(1)" : "translateY(30px) scale(0.95)",
        transition: `all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) ${delay}s`
    })
};

export default Contact;