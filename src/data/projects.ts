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
    title: "Brain Tumor MRI Classification",
    description:
      "Fine-tuned a pretrained ResNet18 in PyTorch to classify brain MRIs as glioma, meningioma, pituitary tumor, or no tumor, and compared it against a CNN trained from scratch. Glioma was the hardest class to catch: missed gliomas were split between meningioma and \"no tumor\", and a missed tumor is the costliest error in screening. I tested class-weighted fine-tuning and a two-model ensemble to fix it; neither beat the base model's test accuracy, so I kept ResNet18 and documented the trade-off.",
    result: "[[95.2%]] test accuracy · [[1,600]] held-out scans · Beat CNN on validation",
    tech: ["pytorch", "transfer-learning", "computer-vision", "model-evaluation"],
    language: "Python",
    github: "https://github.com/hanle25/Brain-Tumor-MRI-Classification",
  },
  {
    title: "Logistics Optimization Platform",
    description:
      "Order-to-truck optimization tool I built and shipped during my internship at Phat Thinh Vina. Bin-packing and distance-based route grouping assign each order to a truck by capacity, weight, and volume, then apply the company's real dispatch rules: 15-ton loads go to a single customer, storage-site transfers, and off-route detection.",
    result: "[[70%]] faster truck assignment · [[~10]] orders a day",
    tech: ["python", "optimization", "bin-packing", "postgresql", "flask", "react"],
    language: "Python / JavaScript",
    github: "https://github.com/hanle25/PhatThinhVina",
  },
  {
    title: "Brain Tumor Detection & Review Flagging",
    description:
      "My capstone: extending the MRI classifier into a two-stage pipeline that first detects whether a tumor is present, then classifies its type. A confidence-based review flag will send uncertain \"no tumor\" predictions to a physician, so likely-missed tumors get a second look.",
    result: "Capstone · In progress",
    tech: ["pytorch", "deep-learning", "computer-vision", "medical-imaging"],
    language: "Python",
  },
];
