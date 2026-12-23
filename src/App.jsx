
import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import './styles/global.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);
  const location = useLocation();

  const publicRoutes = ['/', '/login', '/accept-invitation'];
  const isPublicRoute = publicRoutes.includes(location.pathname);

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth > 768;
      setIsDesktop(desktop);
      setIsSidebarOpen(desktop);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="app">
      {!isPublicRoute && (
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          isDesktop={isDesktop}
        />
      )}
      {/* ✅ FIX: Added dynamic className logic - KEY CHANGE */}
      <main className={!isPublicRoute ? `main-content ${isDesktop && isSidebarOpen ? 'main-content-shifted' : 'main-content-expanded'}` : ''}>
        {!isPublicRoute && (
          <Header
            toggleSidebar={toggleSidebar}
            isDesktop={isDesktop}
            isSidebarOpen={isSidebarOpen}
          />
        )}
        <Outlet />
      </main>
      {!isPublicRoute && <Footer />}
    </div>
  );
}

export default App;
