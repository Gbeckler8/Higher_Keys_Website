import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Videos from './components/Videos';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <div className="grain" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Videos />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
