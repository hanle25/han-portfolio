export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Machine Learning & Data",
    items: ["PyTorch", "scikit-learn", "NumPy", "pandas", "Matplotlib"],
  },
  {
    title: "Languages",
    items: ["Python", "SQL", "TypeScript", "Java", "C++"],
  },
  {
    title: "Web",
    items: ["React", "Next.js", "Flask", "REST APIs", "Tailwind CSS"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "Neon", "Azure SQL"],
  },
  {
    title: "Tools",
    items: ["GitHub", "Jupyter", "VS Code", "Postman", "Vercel", "Excel"],
  },
];
