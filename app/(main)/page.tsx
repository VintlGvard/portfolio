import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Skills from '@/components/Skills';
import Info from '@/components/Info';
import AsciiTicker from '@/components/ui/AsciiTicker';

export default function Home() {
  return (
    <>
      <Hero />
      <AsciiTicker variant="primary" />
      <Skills />
      <Projects />
      <Info />
      <Contact />
    </>
  );
}
