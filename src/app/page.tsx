'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import ProjectsGallery from '@/components/sections/ProjectsGallery';
import VideoEditing from '@/components/sections/VideoEditing';
import GraphicDesign from '@/components/sections/GraphicDesign';
import MotionGraphics from '@/components/sections/MotionGraphics';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div id="work">
        <ProjectsGallery />
        <VideoEditing />
        <GraphicDesign />
        <MotionGraphics />
      </div>
      <About />
      <Contact />
      <Footer />
    </>
  );
}
