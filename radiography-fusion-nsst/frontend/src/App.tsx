import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import FusionTool from './pages/FusionTool';
import { Documentation } from './pages/Documentation';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/tool" element={<FusionTool />} />
          <Route path="/docs" element={<Documentation />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="bg-clinical-900 py-8 text-center text-clinical-400 text-sm">
        <p>© {new Date().getFullYear()} Radiography Fusion Open Source Project.</p>
      </footer>
    </div>
  );
}

export default App;
