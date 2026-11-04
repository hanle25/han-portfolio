export type Photo = {
  id: string;
  title: string;
  number: string;
  description: string;
  date: string;
  location: string;
  src: string;
  alt: string;
  tall?: boolean;
  position?: string;
};

// Order is left-to-right by row on desktop (3 columns) and alternates
// square/tall so phones also read 01 to 06 in sequence.
export const photos: Photo[] = [
  {
    id: "shot-01",
    title: "Highway 1 Arch",
    number: "No. 01",
    description:
      "Driving through a stone gallery on Highway 1 as the Big Sur coast opens up ahead.",
    date: "Apr 2026",
    location: "Big Sur, CA",
    src: "/images/photography/highway1-arch.jpg",
    alt: "A car driving through a stone arch on a coastal highway with the ocean and hills ahead",
    position: "center 60%",
  },
  {
    id: "shot-02",
    title: "Golden Gate in Fog",
    number: "No. 02",
    description:
      "A cyclist locks up below the bridge as fog swallows the far tower.",
    date: "Oct 2026",
    location: "San Francisco, CA",
    src: "/images/photography/golden-gate-fog.jpg",
    alt: "The Golden Gate Bridge fading into fog above a cyclist locking a bike",
    tall: true,
    position: "40% center",
  },
  {
    id: "shot-03",
    title: "Window Seat",
    number: "No. 03",
    description:
      "Two empty chairs and warm wood facing the bay from a Monterey hotel.",
    date: "Apr 2026",
    location: "Monterey, CA",
    src: "/images/photography/hotel-window.jpg",
    alt: "Two armchairs by a large window in a wood-paneled room overlooking the sea",
    position: "center 65%",
  },
  {
    id: "shot-04",
    title: "Lunch by the Bay",
    number: "No. 04",
    description:
      "Diners on a terrace above Monterey Bay while a lone sailboat drifts past.",
    date: "Apr 2026",
    location: "Monterey, CA",
    src: "/images/photography/monterey-diners.jpg",
    alt: "People eating on an outdoor terrace above the ocean with a sailboat on the horizon",
    tall: true,
    position: "20% center",
  },
  {
    id: "shot-05",
    title: "Flower Vendor",
    number: "No. 05",
    description:
      "A street vendor sells flowers straight from her motorbike in Hanoi's Old Quarter.",
    date: "Dec 2025",
    location: "Hanoi, Vietnam",
    src: "/images/photography/hanoi-flower-bike.jpg",
    alt: "A woman selling flowers from a motorbike piled with bouquets on a Hanoi street as a man walks past",
    position: "center 70%",
  },
  {
    id: "shot-06",
    title: "Street Walk",
    number: "No. 06",
    description:
      "All-black streetstyle against a red brick block and a clear California sky.",
    date: "Jan 2026",
    location: "Los Angeles, CA",
    src: "/images/photography/la-shoe-repair.jpg",
    alt: "A person in black walking across a street toward a red shoe repair shop and a palm tree",
    tall: true,
    position: "60% center",
  },
];
