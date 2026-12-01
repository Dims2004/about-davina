import { useRef } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Gallery from "./components/Gallery.jsx";
import Street from "./components/Street.jsx";
import Exhibitions from "./components/Exhibitions.jsx";
import Music from "./components/Music.jsx";
import ContactDialog from "./components/ContactDialog.jsx";
import Footer from "./components/Footer.jsx";
import usePaperClick from "./hooks/usePaperClick.js";

export default function App() {
  usePaperClick();
  const dialogRef = useRef(null);
  const openContact = () => dialogRef.current?.showModal();

  return (
    <>
      <Navbar onEnquire={openContact} />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Street />
        <Exhibitions />
        <Music />
      </main>
      <ContactDialog ref={dialogRef} />
      <Footer />
    </>
  );
}