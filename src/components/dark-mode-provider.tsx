import { useRouter } from '@tanstack/react-router';
import { createContext, type PropsWithChildren, use } from 'react';
import { type DarkMode, setDarkModeServerFn } from '@/lib/dark-mode';

type DarkModeContextVal = {
  darkMode: DarkMode;
  setDarkMode: (val: DarkMode) => void;
};
type Props = PropsWithChildren<{ darkMode: DarkMode }>;

const DarkModeContext = createContext<DarkModeContextVal | null>(null);

export function DarkModeProvider({ children, darkMode }: Props) {
  const router = useRouter();

  return (
    <DarkModeContext value={{ darkMode, setDarkMode }}>
      {children}
    </DarkModeContext>
  );

  function setDarkMode(val: DarkMode) {
    setDarkModeServerFn({ data: val }).then(() => router.invalidate());
  }
}

export function useDarkMode() {
  const val = use(DarkModeContext);
  if (!val) throw new Error('useDarkMode called outside of DarkModeProvider!');
  return val;
}
