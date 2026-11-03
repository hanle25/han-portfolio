export type Photo = {
  id: string;
  title: string;
  number: string;
  description: string;
  date: string;
  category: string;
  tall?: boolean;
};

export const photos: Photo[] = [
  {
    id: "shot-01",
    title: "Campus View",
    number: "No. 01",
    description:
      "Quiet late afternoon walking through campus and capturing calm architectural moments.",
    date: "Nov 2023",
    category: "Workspace",
  },
  {
    id: "shot-02",
    title: "City Towers",
    number: "No. 02",
    description:
      "A vertical city view captured from below with strong lines and contrast.",
    date: "May 2024",
    category: "Travel",
    tall: true,
  },
  {
    id: "shot-03",
    title: "Temple Ruins",
    number: "No. 03",
    description:
      "Standing near ancient architecture and observing texture, shape, and scale.",
    date: "May 2024",
    category: "Research",
    tall: true,
  },
  {
    id: "shot-04",
    title: "Rocky Lake",
    number: "No. 04",
    description:
      "A quiet outdoor scene focused on natural texture, water, and landscape.",
    date: "Jun 2024",
    category: "Nature",
  },
  {
    id: "shot-05",
    title: "Parking Lot",
    number: "No. 05",
    description:
      "Vehicles casting shadows across a quiet parking area under high clouds.",
    date: "Sep 2023",
    category: "Workspace",
  },
  {
    id: "shot-06",
    title: "Street Building",
    number: "No. 06",
    description:
      "A street architecture shot with strong perspective and urban framing.",
    date: "May 2024",
    category: "Street",
    tall: true,
  },
];
