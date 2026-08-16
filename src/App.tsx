import { MotionConfig } from "framer-motion";
import IntroCurtain from "./components/IntroCurtain";
import CustomCursor from "./components/CustomCursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Technology from "./components/Technology";
import Capabilities from "./components/Capabilities";
import Impact from "./components/Impact";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroCurtain />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Technology />
        <Capabilities />
        <Impact />
        <CTA />
      </main>
      <Footer />
      <CustomCursor />
    </MotionConfig>
  );
}
