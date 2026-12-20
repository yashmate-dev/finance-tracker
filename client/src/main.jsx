import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './AuthContext';
import AuthPage from './AuthPage';
import Dashboard from './Dashboard';
import './index.css';

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-8">Loading…</p>;
  return user ? children : <Navigate to="/login" replace />;
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route path="*" element={<Protected><Dashboard /></Protected>} />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);