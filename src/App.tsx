import { MotionConfig } from "framer-motion";
import CursorBackground from "@/components/CursorBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Scanner from "@/components/sections/Scanner";
import HowItWorks from "@/components/sections/HowItWorks";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CursorBackground />
      <Navbar />
      <main><Hero /><Scanner /><HowItWorks /></main>
    </MotionConfig>
  );
}
