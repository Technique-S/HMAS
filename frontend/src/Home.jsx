import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Dashboard from './Dashboard/Dashboard';

export default function Home({ onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      onLogout();
      navigate('/login', { replace: true });
    }
  }, [navigate, onLogout]);

  return (
    <div style={{ textAlign: 'center' }}>
      <button
        onClick={() => navigate('/')}
        aria-label="Back to home"
        className="fixed top-4 left-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 backdrop-blur transition-colors hover:border-slate-700 hover:text-white sm:h-auto sm:w-auto sm:gap-2 sm:px-3 sm:py-2"
      >
        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
        <span className="hidden sm:inline">Back</span>
      </button>
      <Dashboard />
    </div>
  );
}