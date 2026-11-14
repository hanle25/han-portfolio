import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Photography from "@/components/Photography";
import Footer from "@/components/Footer";
import MotionObserver from "@/components/MotionObserver";

export const metadata: Metadata = {
  title: "Photography | Han Le",
};

export default function PhotographyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Photography />
      <Footer />
      <MotionObserver />
    </main>
  );
}
