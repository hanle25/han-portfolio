export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Data & Machine Learning",
    items: ["PyTorch", "scikit-learn", "Pandas", "Matplotlib", "Jupyter", "Power BI", "Excel"],
  },
  {
    title: "Languages",
    items: ["Python", "SQL", "JavaScript", "TypeScript", "Java", "C++", "HTML/CSS"],
  },
  {
    title: "Web Development",
    items: ["React", "Next.js", "Flask", "REST APIs"],
  },
  {
    title: "Databases & Tools",
    items: ["PostgreSQL", "Neon", "Git", "GitHub", "Postman"],
  },
];
