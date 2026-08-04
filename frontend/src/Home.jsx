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
        className="fixed top-4 left-4 z-50 inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-sm font-medium text-slate-300 backdrop-blur transition-colors hover:border-slate-700 hover:text-white"
      >
        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
        Back
      </button>
      <Dashboard />
    </div>
  );
}