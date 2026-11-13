export type Project = {
  title: string;
  description: string;
  result: string;
  tech: string[];
  language: string;
  github?: string;
};

export const projects: Project[] = [
  {
    title: "Brain Tumor Detection & Risk Flagging",
    description:
      "Extending my MRI classifier into an end-to-end pipeline that detects whether a tumor is present, then classifies it as glioma, meningioma, or pituitary tumor. Designing a review flag for tumor-free scans with features linked to elevated risk, so physicians can prioritize those patients for follow-up.",
    result: "Capstone · In progress",
    tech: ["pytorch", "deep-learning", "computer-vision"],
    language: "Python",
  },
  {
    title: "Brain Tumor MRI Classification",
    description:
      "Trained and evaluated a ResNet18 convolutional neural network in PyTorch on [[3,200]] MRI scans to classify them as glioma, meningioma, pituitary tumor, or no tumor. Analyzed the confusion matrix and per-class metrics to pinpoint misclassification patterns between tumor types.",
    result: "[[95%]] test accuracy · [[3,200]] MRI scans",
    tech: ["pytorch", "resnet18", "deep-learning", "computer-vision"],
    language: "Python",
    github: "https://github.com/hanle25/Brain-Tumor-MRI-Classification",
  },
  {
    title: "Logistics Optimization Platform",
    description:
      "Web-based logistics optimization platform built during my internship at Phat Thinh Vina (React, Flask, Neon/PostgreSQL). Bin-packing and distance-based route grouping match each order to a suitable truck by capacity, weight, and volume.",
    result: "[[~10]] orders a day · [[70%]] faster truck assignment",
    tech: ["react", "flask", "postgresql", "bin-packing", "route-optimization"],
    language: "JavaScript / Python",
    github: "https://github.com/hanle25/PhatThinhVina",
  },
  {
    title: "Airport Ground Handling Simulation",
    description:
      "Python simulation of aircraft turnarounds that processes [[15+]] concurrent flight operations with automated gate assignment. Analyzed flight performance, turnaround delays, and operational results with pandas and visualized them in Matplotlib.",
    result: "[[15+]] concurrent flights · Automated gate assignment",
    tech: ["numpy", "pandas", "matplotlib", "simulation"],
    language: "Python",
    github: "https://github.com/hanle25/Aircraft-Operations-Management-System",
  },
];
