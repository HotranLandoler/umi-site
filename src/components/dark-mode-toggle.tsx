import { Moon, Sun } from 'lucide-react';
import { useDarkMode } from '@/components/dark-mode-provider';
import { Button } from '@/components/ui/button';

export function DarkModeToggle() {
  const { darkMode, setDarkMode } = useDarkMode();

  return (
    <Button
      onClick={toggleDarkMode}
      variant="ghost"
      size="icon"
      aria-label="切换夜间模式"
    >
      <Sun className="h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:-rotate-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:rotate-90" />
    </Button>
  );

  function toggleDarkMode() {
    setDarkMode(darkMode === 'dark' ? 'light' : 'dark');
  }
}
