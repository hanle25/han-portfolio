export type Project = {
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  result: string;
  tech: string[];
  language: string;
  github: string;
};

export const projects: Project[] = [
  {
    title: "Brain Tumor MRI Classification",
    description:
      "Trained a ResNet18 convolutional neural network in PyTorch to classify brain MRI scans as glioma, meningioma, pituitary tumor, or no tumor.",
    metric: "95%",
    metricLabel: "accuracy",
    result: "95% accuracy · Improved model in progress (capstone)",
    tech: ["pytorch", "resnet18", "deep-learning", "computer-vision"],
    language: "Python",
    github: "https://github.com/hanle25/Brain-Tumor-MRI-Classification",
  },
  {
    title: "Truck Assignment Web App",
    description:
      "Delivery planning tool built during my internship at Phat Thinh Vina. Packs orders into trucks with bin packing under capacity limits and groups customers into routes by distance and detour, with a React frontend, Flask API, and PostgreSQL database.",
    metric: "70%",
    metricLabel: "faster",
    result: "Cut truck assignment time by 70%",
    tech: ["react", "flask", "postgresql", "bin-packing", "route-optimization"],
    language: "JavaScript / Python",
    github: "https://github.com/hanle25/PhatThinhVina",
  },
  {
    title: "Airport Ground Handling Simulation",
    description:
      "Randomized Python simulation of aircraft turnarounds: parallel ground-handling tasks, a 10% per-task disruption model, and priority-queue gate assignment across 10 gates, with turnaround analysis in pandas and Matplotlib. Based on published ground-handling research.",
    metric: "10",
    metricLabel: "gates",
    result: "10 gates · 6 parallel tasks · 10% disruption model",
    tech: ["numpy", "pandas", "matplotlib", "simulation"],
    language: "Python",
    github: "https://github.com/hanle25/Aircraft-Operations-Management-System",
  },
];
