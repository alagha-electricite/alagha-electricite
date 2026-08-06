import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Offer from './pages/Offer';
import OfferDetail from './pages/OfferDetail';
import Contact from './pages/Contact';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="offer" element={<Offer />} />
          <Route path="offer/:id" element={<OfferDetail />} />
          <Route path="service" element={<Services />} />
          <Route path="service/:id" element={<ServiceDetail />} />
          <Route path="project" element={<Projects />} />
          <Route path="project/:id" element={<ProjectDetail />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}
