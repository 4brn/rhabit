import { MoonStarIcon, SunIcon } from 'lucide-react';
import { db } from '../lib/db';
import { useState, useEffect } from 'react';

export default function ThemeControler() {
  const [current, setCurrent] = useState('');

  useEffect(() => {
    db.settings.toCollection().first((item) => {
      setCurrent(item.theme);
    });
  }, []);

  const handleThemeChange = () => {
    const newTheme = current === 'dark' ? 'light' : 'dark';
    setCurrent(newTheme);
  };

  return (
    <label className="swap btn btn-ghost btn-square">
      <input
        type="checkbox"
        className="theme-controller"
        value="dark"
        onInput={handleThemeChange}
      />
      {current === 'dark' ? <SunIcon /> : <MoonStarIcon />}
    </label>
  );
}
