import { MoonStarIcon, SunIcon } from 'lucide-react';
import { useState } from 'react';

export default function ThemeControler() {
  const isDarkTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const [current, setCurrent] = useState(isDarkTheme ? 'dark' : 'light');

  const handleThemeChange = async () => {
    const newTheme = current === 'dark' ? 'light' : 'dark';
    setCurrent(newTheme);
  };

  return (
    <label className="swap btn btn-ghost btn-square">
      <input
        type="checkbox"
        className="theme-controller"
        value={current === 'dark' ? 'dark' : 'light'}
        onInput={handleThemeChange}
      />
      {current === 'dark' ? <MoonStarIcon /> : <SunIcon />}
    </label>
  );
}
