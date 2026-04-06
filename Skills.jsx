import React, { useEffect, useState } from "react";

const Skills = () => {

    const [animate, setAnimate] = useState(false);
    const [percentages, setPercentages] = useState({});

    const skillsData = [
        {
            category: "Programming",
            items: [
                { name: "Java", level: 85 },
                { name: "JavaScript", level: 75 }
            ]
        },
        {
            category: "Web Development",
            items: [
                { name: "React", level: 80 },
                { name: "HTML", level: 90 },
                { name: "CSS", level: 85 }
            ]
        },
        {
            category: "Tools",
            items: [
                { name: "Git", level: 70 },
                { name: "MySQL", level: 75 },
                { name: "Power BI", level: 65 }
            ]
        }
    ];

    useEffect(() => {
        setTimeout(() => {
            setAnimate(true);

            const counts = {};
            skillsData.forEach(group => {
                group.items.forEach(skill => {
                    counts[skill.name] = 0;
                    const interval = setInterval(() => {
                        counts[skill.name] += 1;
                        setPercentages({ ...counts });
                        if (counts[skill.name] >= skill.level) clearInterval(interval);
                    }, 15);
                });
            });
        }, 300);
    }, []);

    return (
        <section id="skills" style={styles.section}>
            <h2 style={styles.mainHeading}>My Skills</h2>

            {/* 🔥 Horizontal Row */}
            <div style={styles.row}>
                {skillsData.map((group, index) => (
                    <div
                        key={index}
                        style={styles.categoryBox}
                        onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                        onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                    >
                        <h3 style={styles.categoryTitle}>{group.category}</h3>

                        {group.items.map((skill, i) => (
                            <div key={i} style={styles.skillBox}>
                                <div style={styles.label}>
                                    <span>{skill.name}</span>
                                    <span>{percentages[skill.name] || 0}%</span>
                                </div>

                                <div style={styles.barBg}>
                                    <div
                                        style={{
                                            ...styles.barFill,
                                            width: animate ? skill.level + "%" : "0%",
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

        </section>
    );
};

const styles = {
    section: {
        padding: "80px 20px",
        background: "LavenderBlush"
    },

    mainHeading: {
        textAlign: "center",
        fontSize: "34px",
        color: "rgb(202, 62, 200)",
        marginBottom: "40px"
    },

    // 🔥 Horizontal layout
    row: {
        display: "flex",
        justifyContent: "center",
        gap: "30px",
        flexWrap: "wrap"
    },

    categoryBox: {
        width: "300px",
        padding: "20px",
        borderRadius: "10px",
        background: "lavenderblush",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        transition: "transform 0.3s"
    },

    categoryTitle: {
        fontSize: "22px",
        color: "rgb(202, 62, 200)",
        marginBottom: "20px"
    },

    skillBox: {
        marginBottom: "20px"
    },

    label: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "5px",
        fontSize: "16px",
        color: "#333",
        fontWeight: "bold"
    },

    barBg: {
        width: "100%",
        height: "12px",
        background: "lavenderblush",
        borderRadius: "10px",
        overflow: "hidden"
    },

    barFill: {
        height: "12px",
        background: "linear-gradient(to right, #00fff7, #ff00ff)",
        borderRadius: "10px",
        transition: "width 1.5s ease-in-out",
        boxShadow: "0 3px 8px rgba(255,126,0,0.5)"
    }
};

export default Skills;