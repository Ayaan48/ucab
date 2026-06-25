import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import IntroVideo from './components/IntroVideo';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Uhome from './pages/Uhome';
import Cabs from './pages/Cabs';
import BookCab from './pages/BookCab';
import Mybookings from './pages/Mybookings';

import Alogin from './pages/Alogin';
import Aregister from './pages/Aregister';
import Ahome from './pages/Ahome';
import Users from './pages/Users';
import UserEdit from './pages/UserEdit';
import Bookings from './pages/Bookings';
import Acabs from './pages/Acabs';
import Acabedit from './pages/Acabedit';
import Addcar from './pages/Addcar';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== 'user') return <Navigate to="/login" replace />;
  return children;
}

function AdminRoute({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== 'admin') return <Navigate to="/admin/login" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/uhome" element={<ProtectedRoute><Uhome /></ProtectedRoute>} />
      <Route path="/cabs" element={<ProtectedRoute><Cabs /></ProtectedRoute>} />
      <Route path="/bookcab/:id" element={<ProtectedRoute><BookCab /></ProtectedRoute>} />
      <Route path="/mybookings" element={<ProtectedRoute><Mybookings /></ProtectedRoute>} />

      <Route path="/admin/login" element={<Alogin />} />
      <Route path="/admin/register" element={<Aregister />} />
      <Route path="/admin/home" element={<AdminRoute><Ahome /></AdminRoute>} />
      <Route path="/admin/users" element={<AdminRoute><Users /></AdminRoute>} />
      <Route path="/admin/users/edit/:id" element={<AdminRoute><UserEdit /></AdminRoute>} />
      <Route path="/admin/bookings" element={<AdminRoute><Bookings /></AdminRoute>} />
      <Route path="/admin/cabs" element={<AdminRoute><Acabs /></AdminRoute>} />
      <Route path="/admin/cabs/edit/:id" element={<AdminRoute><Acabedit /></AdminRoute>} />
      <Route path="/admin/cabs/add" element={<AdminRoute><Addcar /></AdminRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  // Show intro once per browser session
  const [introDone, setIntroDone] = useState(
    () => !!sessionStorage.getItem('ucab_intro_done')
  );

  const handleIntroDone = () => {
    sessionStorage.setItem('ucab_intro_done', '1');
    setIntroDone(true);
  };

  if (!introDone) {
    return <IntroVideo onComplete={handleIntroDone} />;
  }

  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}
