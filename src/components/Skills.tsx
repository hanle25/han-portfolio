export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "Java", "C++", "SQL"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend",
    items: ["Flask", "REST API", "SQLAlchemy"],
  },
  {
    title: "Database & Data",
    items: ["PostgreSQL", "Neon", "Azure SQL", "Pandas", "Excel"],
  },
  {
    title: "Machine Learning",
    items: ["PyTorch", "ResNet18", "Scikit-Learn", "Matplotlib"],
  },
  {
    title: "Tools",
    items: ["GitHub", "VS Code", "Postman", "Vercel"],
  },
];