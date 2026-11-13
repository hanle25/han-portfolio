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
        "Supported [[218]] students in Management Information Systems over the academic year with SQL, database design, and Python through office hours and one-on-one debugging.",
        "Prepared course materials and resolved technical issues for instructors, keeping labs and assignments on schedule.",
        "Taught debugging strategies so students could resolve database and code errors on their own.",
        ],
        tech: ["Python", "SQL", "Excel", "Canvas", "Student Support"],
    },
    {
        role: "Software Engineer Intern (Full-Stack & Data)",
        company: "Phat Thinh Vina",
        location: "Ho Chi Minh City, Vietnam",
        date: "Apr 2025 – Sep 2025",
        type: "Internship",
        points: [
        "Replaced a manual truck assignment process with a web-based logistics optimization platform (React, Flask, Neon/PostgreSQL) that schedules [[~10]] B2B orders a day ([[800]] kg – [[4]] tons each) across a [[2–3]] truck fleet, reducing assignment time by [[70%]].",
        "Designed a relational PostgreSQL schema for customers, vehicles, storage sites, and delivery orders, giving dispatch staff a single consistent source of delivery data.",
        "Implemented bin-packing and distance-based route grouping algorithms that check truck capacity, product weight, and volume to match each order to a suitable truck, improving truck utilization and lowering delivery costs.",
        "Developed customer grouping and off-route detection features that helped staff plan deliveries faster and avoid costly detours.",
        ],
        tech: ["React", "Flask", "PostgreSQL", "Neon", "SQLAlchemy", "Bin Packing", "Route Optimization"],
    },
    {
        role: "Technical Student Assistant",
        company: "Student Innovation Idea Labs",
        location: "Pomona, CA",
        date: "Nov 2024 – May 2025",
        type: "Campus Role",
        points: [
        "Built a Repetier account creation system (React, JavaScript, HTML/CSS) serving [[600–800]] 3D printing lab user accounts.",
        "Redesigned the SIIL's public, campus-wide website to improve accessibility and user experience.",
        "Troubleshot lab hardware and software issues with IT staff to keep lab operations reliable.",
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