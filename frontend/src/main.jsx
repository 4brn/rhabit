// Remove StrictMode after development
import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';
import './style.css';

import DashboardLayout from './layouts/DashboardLayout';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Achievements from './pages/Achievements';
import Habits from './pages/Habits';
import Tasks from './pages/Tasks';
import Profile from './pages/Profile';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

const root = document.getElementById('root');
ReactDOM.createRoot(root).render(
  // <StrictMode>
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="settings" element={<Settings />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="habits" element={<Habits />} />
            <Route path="habits/create" element={<Tasks />} />
            <Route path="profile" element={<Profile />} />
            <Route path="habits/edit/:id" element={<Tasks />} />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  </AuthProvider>,
  // </StrictMode>,
);
