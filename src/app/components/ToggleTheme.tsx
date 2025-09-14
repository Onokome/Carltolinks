'use client';
import { SunIcon, MoonIcon } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="bg-gray-50 dark:bg-gray-800 w-9 h-9 rounded-full flex items-center justify-center ">
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className='hover:cursor-pointer'
    >
      {theme === 'light' ? <MoonIcon className="w-6 h-6 text-gray-600"/> : <SunIcon className="w-6 h-6 text-gray-600"/>}
    </button>
    </div>
  );
}
