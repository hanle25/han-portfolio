export type Experience = {
    role: string;
    company: string;
    location: string;
    date: string;
    type: string;
    points: string[];
    tech: string[];
};

export const experience: Experience[] = [
    {
        role: "B.S. Computer Information Systems",
        company: "Cal Poly Pomona",
        location: "Pomona, CA",
        date: "Aug 2024 – May 2027 (Expected)",
        type: "Education",
        points: [
        "Minor in Data Science.",
        "GPA: [[3.8]]",
        "Capstone: Brain Tumor Detection & Risk Flagging (in progress).",
        ],
        tech: [],
    },
    {
        role: "Instructor Student Assistant",
        company: "Cal Poly Pomona — CIS Department",
        location: "Pomona, CA",
        date: "Sep 2025 – May 2026",
        type: "Student Assistant",
        points: [
        "Taught SQL querying, database design, and Python to [[218]] Management Information Systems students over the academic year through office hours and one-on-one debugging.",
        "Prepared course materials and fixed lab technical issues for instructors, keeping assignments on schedule.",
        ],
        tech: ["Python", "SQL", "Database Design", "Debugging"],
    },
    {
        role: "Software Engineer Intern\n(Full-Stack & Data)",
        company: "Phat Thinh Vina",
        location: "Ho Chi Minh City, Vietnam",
        date: "Apr 2025 – Sep 2025",
        type: "Internship",
        points: [
        "Cut truck assignment time by [[70%]] by replacing a manual dispatch process with an order-to-truck optimization tool (Python, Flask, PostgreSQL, React) used daily for [[~10]] B2B orders of [[800]] kg – [[4]] tons across a [[2–3]] truck fleet.",
        "Wrote bin-packing and distance-based route-grouping algorithms that match each order to a truck by capacity, weight, and volume, then encoded real dispatch rules: 15-ton loads limited to one customer, storage-site transfers, and off-route detection.",
        "Designed the PostgreSQL schema for customers, vehicles, storage sites, and orders (SQLAlchemy models, Alembic migrations), giving dispatch staff one consistent source of delivery data.",
        ],
        tech: ["Python", "Flask", "PostgreSQL", "SQLAlchemy", "React", "Bin Packing", "Route Optimization"],
    },
    {
        role: "Technical Student Assistant",
        company: "Student Innovation Idea Labs",
        location: "Pomona, CA",
        date: "Nov 2024 – May 2025",
        type: "Campus Role",
        points: [
        "Built an account creation system (React, JavaScript) for the 3D printing lab's [[600–800]] Repetier user accounts.",
        "Redesigned the lab's public, campus-wide website for accessibility.",
        ],
        tech: ["React", "JavaScript", "HTML/CSS", "Accessibility"],
    },
    {
        role: "A.S. Computer Science & A.S. Mathematics",
        company: "Orange Coast College",
        location: "Costa Mesa, CA",
        date: "Jan 2022 – May 2024",
        type: "Education",
        points: [
        "Earned a C++ Programming certificate.",
        ],
        tech: ["C++ Programming", "Calculus I", "Calculus II", "Calculus III", "Linear Algebra & Differential Equations"],
    },
];