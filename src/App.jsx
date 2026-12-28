import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ContentProvider } from './context/ContentContext';
import Navbar from './components/Navbar';
import ContactFooter from './components/ContactFooter';
import CursorDot from './components/CursorDot';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-white text-[#000000]">
      {!isAdmin && <CursorDot />}
      {!isAdmin && <Navbar />}
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<Navigate to="/#about" replace />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route
              path="/marketing"
              element={<ServiceDetailPage serviceId="marketing" />}
            />
            <Route
              path="/branding"
              element={<ServiceDetailPage serviceId="branding" />}
            />
            <Route
              path="/production"
              element={<ServiceDetailPage serviceId="production" />}
            />
            <Route
              path="/content-creation"
              element={<ServiceDetailPage serviceId="content-creation" />}
            />
            <Route
              path="/services/:serviceId"
              element={<ServiceDetailPage />}
            />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
      {!isAdmin && <ContactFooter />}
    </div>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </ContentProvider>
  );
}
