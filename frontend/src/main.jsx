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

const root = document.getElementById('root');
ReactDOM.createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="settings" element={<Settings />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="habits" element={<div>habits</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
