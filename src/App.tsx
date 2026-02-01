import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import PlaceholderPage from './components/PlaceholderPage';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<PlaceholderPage title="Home Page" />} />
          <Route path="/services" element={<PlaceholderPage title="Services Overview" />} />
          <Route path="/services/solar" element={<PlaceholderPage title="Solar Energy" />} />
          <Route path="/services/cameras" element={<PlaceholderPage title="Security Cameras" />} />
          <Route path="/services/bms" element={<PlaceholderPage title="BMS Systems" />} />
          <Route path="/services/electrical" element={<PlaceholderPage title="Electrical Services" />} />
          <Route path="/services/access" element={<PlaceholderPage title="Access Control" />} />
          <Route path="/services/smart-home" element={<PlaceholderPage title="Smart Home" />} />
          <Route path="/products" element={<PlaceholderPage title="Products" />} />
          <Route path="/blog" element={<PlaceholderPage title="Blog" />} />
          <Route path="/projects" element={<PlaceholderPage title="Projects" />} />
          <Route path="/testimonials" element={<PlaceholderPage title="Testimonials" />} />
          <Route path="/contact" element={<PlaceholderPage title="Contact" />} />
          <Route path="/quote" element={<PlaceholderPage title="Get a Quote" />} />
          {/* Placeholder for individual blog post and project pages */}
          <Route path="/blog/:id" element={<PlaceholderPage title="Blog Post" />} />
          <Route path="/projects/:id" element={<PlaceholderPage title="Project Detail" />} />
          {/* Add a catch-all for missing pages */}
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
