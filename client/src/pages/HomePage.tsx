import Hero from '../components/Hero';
import About from '../components/About';
import News from '../components/News';
import Videos from '../components/Videos';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <News />
      <Videos />
      <Gallery />
      <Contact />
    </>
  );
}
