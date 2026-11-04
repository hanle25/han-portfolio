export type Experience = {
    role: string;
    company: string;
    location: string;
    date: string;
    type: string;
    description: string;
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
        description:
        "Supported students and instructors with programming, database, and information systems course materials.",
        points: [
        "Helped students understand Python, databases, and system concepts.",
        "Assisted with course materials, troubleshooting, and student support.",
        ],
        tech: ["Python", "SQL", "Excel", "Canvas", "Student Support"],
    },
    {
        role: "Full-Stack Developer / Data Engineer Intern",
        company: "Phat Thinh Vina",
        location: "Ho Chi Minh City, Vietnam",
        date: "Apr 2025 – Sep 2025",
        type: "Internship",
        description:
        "Built an internal delivery planning tool that helps employees assign trucks to customers using distance, capacity, storage, and route constraints.",
        points: [
        "Reduced truck assignment time by 70% through automated routing logic.",
        "Designed PostgreSQL schemas for customers, vehicles, storages, and delivery records.",
        "Developed the frontend with React and the backend with Flask.",
        ],
        tech: ["React", "Flask", "PostgreSQL", "SQLAlchemy", "REST API"],
    },
    {
        role: "Technical Student Assistant",
        company: "Student Innovation Idea Labs",
        location: "Pomona, CA",
        date: "Nov 2024 – May 2025",
        type: "Campus Role",
        description:
        "Supported technical projects, website updates, and student innovation activities.",
        points: [
        "Helped maintain web content and improve usability.",
        "Supported students with technical setup and project development.",
        ],
        tech: ["Web Support", "CMS", "Accessibility", "Technical Support"],
    },
];