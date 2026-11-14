export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Machine Learning",
    items: ["PyTorch", "torchvision", "scikit-learn", "CNNs", "Transfer Learning", "Model Evaluation"],
  },
  {
    title: "Data",
    items: ["Python", "pandas", "NumPy", "SQL", "PostgreSQL", "SQLAlchemy", "Matplotlib", "Jupyter"],
  },
  {
    title: "Engineering",
    items: ["Git", "Flask", "REST APIs", "React", "Next.js", "TypeScript"],
  },
  {
    title: "Other Languages",
    items: ["Java", "C++"],
  },
];
