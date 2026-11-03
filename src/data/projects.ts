export type Project = {
  title: string;
  description: string;
  tech: string[];
  language: string;
  github: string;
  stars?: number;
  forks?: number;
  version?: string;
};

export const projects: Project[] = [
  {
    title: "Truck Assignment Web Application",
    description:
      "Internal delivery planning system that assigns trucks to customers using distance, capacity, storage, and route constraints.",
    tech: ["react", "flask", "postgresql", "sqlalchemy", "rest-api"],
    language: "TypeScript / Python",
    github: "https://github.com/hanle25/PhatThinhVina",
    stars: 0,
    forks: 0,
  },
  {
    title: "Brain Tumor MRI Classification",
    description:
      "PyTorch ResNet18 model that classifies brain MRI images into glioma, meningioma, no tumor, and pituitary tumor categories.",
    tech: ["python", "pytorch", "resnet18", "machine-learning"],
    language: "Python",
    github: "https://github.com/hanle25/Brain-Tumor-MRI-Classification",
    stars: 0,
    forks: 0,
  },
  {
    title: "Aircraft Operations Management System",
    description:
      "Python simulation system for aircraft turnaround operations, gate assignment, disruption handling, and operations analytics.",
    tech: ["python", "pandas", "simulation", "analytics"],
    language: "Python",
    github: "https://github.com/hanle25/Aircraft-Operations-Management-System",
    stars: 0,
    forks: 0,
  },
];