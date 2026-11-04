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
        "GPA: 3.8",
        "Capstone: building an improved brain tumor MRI classifier (in progress).",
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
        "Supported students and instructors with programming, database, and information systems course materials.",
        "Helped students understand Python, databases, and system concepts.",
        "Assisted with course materials, troubleshooting, and student support.",
        ],
        tech: ["Python", "SQL", "Excel", "Canvas", "Student Support"],
    },
    {
        role: "Software Engineer Intern",
        company: "Phat Thinh Vina",
        location: "Ho Chi Minh City, Vietnam",
        date: "Apr 2025 – Sep 2025",
        type: "Internship",
        points: [
        "Built a truck assignment web app (React, Flask REST API, PostgreSQL) that helps employees assign trucks to customers.",
        "Reduced truck assignment time by 70% by automating the assignment calculations.",
        "Designed the load calculation: per-category space factors, first-fit-decreasing bin packing under truck capacity, and smallest-fit truck selection across 9 truck sizes.",
        "Built distance-based route grouping (haversine): adds stops with a detour of 25% or less, or the nearest customer within 15 km, up to 2 customer stops and 2 warehouse pickups per truck.",
        "Designed the PostgreSQL schema with SQLAlchemy models and migrations, and deployed the app on the office server with weekday auto-start and auto-stop.",
        ],
        tech: ["React", "Flask", "PostgreSQL", "SQLAlchemy", "Bin Packing", "Route Optimization"],
    },
    {
        role: "Technical Student Assistant",
        company: "Student Innovation Idea Labs",
        location: "Pomona, CA",
        date: "Nov 2024 – May 2025",
        type: "Campus Role",
        points: [
        "Developed a Repetier account creation system using React, JavaScript, HTML, and CSS for 3D printing lab users.",
        "Redesigned and optimized the SIIL website to improve accessibility and user experience.",
        "Troubleshot technical issues with IT staff, helping maintain reliable lab operations.",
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
        tech: ["C++ Programming", "Calculus I", "Calculus II", "Calculus III", "Linear Algebra", "Differential Equations"],
    },
];