export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend",
    items: ["Flask", "Python", "REST API", "Java", "C++"],
  },
  {
    title: "Database & Data",
    items: ["PostgreSQL", "SQL", "Neon", "Azure SQL", "Pandas", "Excel"],
  },
  {
    title: "Tools",
    items: ["GitHub", "VS Code", "Postman", "Vercel"],
  },
];