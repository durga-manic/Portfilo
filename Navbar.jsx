import React from "react";

const Navbar = () => {
    return (
        <nav style={styles.nav}>
            <h2 style={styles.logo}>Durga</h2>

            <ul style={styles.menu}>
                <li><a href="#about" style={styles.link}>About</a></li>
                <li><a href="#skills" style={styles.link}>Skills</a></li>
                <li><a href="#projects" style={styles.link}>Projects</a></li>
                <li><a href="#certifications" style={styles.link}>Certifications</a></li>
                <li><a href="#contact" style={styles.link}>Contact</a></li>
            </ul>
        </nav>
    );
};

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "#0a192f",
        color: "#fff",
        position: "fixed",
        width: "100%",
        top: 0,
        zIndex: 1000
    },

    logo: {
        color: "rgb(202, 62, 200)"
    },

    menu: {
        display: "flex",
        gap: "25px",
        listStyle: "none"
    },

    link: {
        textDecoration: "none",
        color: "#fff"
    }
};

export default Navbar;