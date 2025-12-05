import { PanelRightCloseIcon, TrophyIcon, LogOut, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import ThemeControler from './ThemeControler';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar w-full bg-base-200">
      {/* Sidebar toggle icon */}
      <div className="navbar-start">
        <label
          id="sidebar-label"
          htmlFor="sidebar"
          aria-label="open sidebar"
          className="btn btn-square btn-ghost"
        >
          <PanelRightCloseIcon />
        </label>
      </div>
      <div className="navbar-center">
        <Link to="/" className="btn btn-ghost text-xl">
          Rhabit
        </Link>
      </div>
      <div className="navbar-end flex gap-2">
        {user && (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar placeholder">
              <div className="bg-neutral text-neutral-content rounded-full w-10">
                <span className="text-xl">{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
              </div>
            </div>
            <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
              <li>
                <Link to="/dashboard/profile" className="justify-between">
                Profile 
                <span className="badge">New</span>
                </Link>
              </li>
              <li><a>Settings</a></li>
              <li><a onClick={handleLogout}><LogOut className="w-4 h-4" /> Logout</a></li>
            </ul>
          </div>
        )}
        <ThemeControler />
      </div>
    </nav>
  );
}
