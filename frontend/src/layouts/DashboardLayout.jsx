import {
  HomeIcon,
  SettingsIcon,
  TrophyIcon,
  ClipboardCheckIcon,
} from 'lucide-react';
import { Link, Outlet } from 'react-router';

import NavBar from '../components/NavBar';

function SideButton({ url, text, icon }) {
  return (
    <Link to={url}>
      <li>
        <button
          className="p-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
          data-tip={text}
          onClick={() => {
            if (window.innerWidth < 1024) {
              document.getElementById('sidebar-label').click();
            }
          }}
        >
          {icon}
          <span className="text-lg is-drawer-close:hidden">{text}</span>
        </button>
      </li>
    </Link>
  );
}

export default function PageLayout() {
  return (
    <main>
      <div className="drawer lg:drawer-open">
        <input id="sidebar" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content">
          <NavBar />

          {/* Pages will render here */}
          <div className="p-4">
            <Outlet />
          </div>
        </div>

        <div className="drawer-side is-drawer-close:overflow-visible z-1">
          <label htmlFor="sidebar" className="drawer-overlay"></label>
          <div className="flex flex-col items-start min-h-full bg-base-300 is-drawer-close:w-14 is-drawer-open:w-64">
            {/* Sidebar content here */}
            <ul className="menu w-full grow pt-3">
              {/* Homepage*/}
              <SideButton url={'/'} text={'Homepage'} icon={<HomeIcon />} />

              {/* Habits*/}
              <SideButton
                url={'/dashboard/habits'}
                text={'Habits'}
                icon={<ClipboardCheckIcon />}
              />

              {/* Achievements*/}
              <SideButton
                url={'/dashboard/achievements'}
                text={'Achievements'}
                icon={<TrophyIcon />}
              />

              {/* Settings*/}
              <SideButton
                url={'/dashboard/settings'}
                text={'Settings'}
                icon={<SettingsIcon />}
              />
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
