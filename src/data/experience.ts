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
        role: "Instructor Student Assistant",
        company: "Cal Poly Pomona — CIS Department",
        location: "Pomona, CA",
        date: "Sept 2025 – May 2026",
        type: "Student Assistant",
        points: [
        "Supported students and instructors with programming, database, and information systems course materials.",
        "Helped students understand Python, databases, and system concepts.",
        "Assisted with course materials, troubleshooting, and student support.",
        ],
        tech: ["Python", "SQL", "Excel", "Canvas", "Student Support"],
    },
    {
        role: "Software Engineer Intern (Logistics Optimization)",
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
        "Supported technical projects, website updates, and student innovation activities.",
        "Helped maintain web content and improve usability.",
        "Supported students with technical setup and project development.",
        ],
        tech: ["Web Support", "CMS", "Accessibility", "Technical Support"],
    },
];