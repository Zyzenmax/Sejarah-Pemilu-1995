import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Parties from './components/Parties';
import Results from './components/Results';
import Significance from './components/Significance';
import Quiz from './components/Quiz';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'timeline', 'parties', 'results', 'significance', 'quiz'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />
      <Timeline />
      <Parties />
      <Results />
      <Significance />
      <Quiz />

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            Website Edukatif Pemilu 1955 - Belajar Sejarah Demokrasi Indonesia
          </p>
          <p className="text-gray-500 text-sm mt-2">
            © 2025 - Bagus Hasan Ali
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
