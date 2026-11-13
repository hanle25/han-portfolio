import Navbar from "@/components/Navbar";
import Profile from "@/components/Profile";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Toolkit from "@/components/Toolkit";
import Photography from "@/components/Photography";
import ContactTerminal from "@/components/ContactTerminal";
import Footer from "@/components/Footer";
import MotionObserver from "@/components/MotionObserver";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Profile />
      <Projects />
      <Experience />
      <Toolkit />
      <Photography />
      <ContactTerminal />
      <Footer />
      <MotionObserver />
    </main>
  );
}