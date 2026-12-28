import Hero from '../components/Hero';
import Featured from '../components/Featured';
import SelectedWork from '../components/SelectedWork';
import Process from '../components/Process';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Research from '../components/Research';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle();

  return (
    <>
      <Hero />
      {/* Backgrounds alternate from here: white, grey, white... Swap them when reordering */}
      <Featured />
      <Projects />
      <SelectedWork />
      <Process />
      <Skills />
      <Research />
    </>
  );
}
