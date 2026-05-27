import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Menu from './pages/Menu';
import Delivery from './pages/Delivery';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#d4af37] selection:text-[#0a0a0a]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/delivery" element={<Delivery />} />
        </Routes>
        
        {/* Footer for Olive Kitchen */}
        <footer className="py-12 border-t border-white/5 text-center text-gray-500 text-sm bg-[#0a0a0a]">
          <p>© 2026 THE OLIVE KITCHEN. ALL RIGHTS RESERVED.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
