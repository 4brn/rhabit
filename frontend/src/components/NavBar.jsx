import { PanelRightCloseIcon, TrophyIcon } from 'lucide-react';
import { Link } from 'react-router';
import ThemeControler from './ThemeControler';

export default function NavBar() {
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
        <ThemeControler />
      </div>
    </nav>
  );
}
