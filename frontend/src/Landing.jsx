import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const DroneScene = lazy(() => import('./DroneScene'));

export default function Landing({ isAuthenticated, user, onLogout }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDrone, setShowDrone] = useState(false);
  const droneZoneRef = useRef(null);

  useEffect(() => {
    const node = droneZoneRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShowDrone(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowDrone(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleNav = (tab) => {
    setActiveTab(tab);
    setMenuOpen(false);
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  const handleSignOut = () => {
    setMenuOpen(false);
    onLogout();
    navigate('/', { replace: true });
  };

  return (
    <div className="landing-page">
    <div className="app-container">
      <header>
        <div className="nav-left">
          <a
            href="#"
            className={activeTab === 'home' ? 'nav-link active' : 'nav-link'}
            data-tab="home"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
          >
            Home
          </a>
          <a
            href="#"
            className={activeTab === 'about' ? 'nav-link active' : 'nav-link'}
            data-tab="about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('about');
            }}
          >
            About
          </a>
        </div>

        <div className="nav-right">
          {isAuthenticated && (
            <div
              className="user-profile"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((open) => !open);
              }}
            >
              <i className="fa-regular fa-user"></i>
              <span>{user?.name}</span>
              <i className="fa-solid fa-chevron-down"></i>
            </div>
          )}
        </div>
      </header>

      {isAuthenticated && (
        <div className={menuOpen ? 'user-menu active' : 'user-menu'}>
          <div className="user-menu-item">
            <i className="fa-regular fa-user" style={{ marginRight: '8px' }}></i> Account Settings
          </div>
          <div
            className="user-menu-item"
            style={{
              color: '#ff5555',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              marginTop: '5px',
            }}
            onClick={handleSignOut}
          >
            <i className="fa-solid fa-right-from-bracket" style={{ marginRight: '8px' }}></i> Sign Out
          </div>
        </div>
      )}

      <div className="video-container">
        <video autoPlay loop muted playsInline className="drone-video">
          <source src="/video-background-remover.webm" type="video/webm" />
        </video>
      </div>

      <div className="hero-content">
        <h1 className="hero-title">Harm Aware System</h1>
        <p className="hero-description">
          Single bodied threat detection system scaling security and protecting integrity
        </p>
        {isAuthenticated ? (
          <button className="btn-primary" onClick={() => navigate('/home')}>
            Go To App
          </button>
        ) : (
          <button className="btn-primary" onClick={handleSignIn}>
            Sign in
          </button>
        )}
      </div>
    </div>

    <section className="drone-section" ref={droneZoneRef}>
      <span className="drone-kicker">Live 3D Preview</span>
      <h2 className="drone-heading">Threat Detection Camera</h2>
      <p className="drone-copy">
        A physically grounded surveillance unit — hovering with a stable,
        soft-cast footprint beneath the lens.
      </p>
      {showDrone && (
        <Suspense fallback={<div className="drone-loader" aria-hidden="true" />}>
          <DroneScene />
        </Suspense>
      )}
    </section>
  </div>
  );
}