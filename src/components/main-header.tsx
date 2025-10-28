import { DarkModeToggle } from './dark-mode-toggle';
import { Logo } from './logo';
import { Button } from './ui/button';
import { SearchBar } from './ui/search-bar';

export function MainHeader() {
  return (
    <header className="fixed top-0 w-full bg-background z-10">
      <div className="px-8 py-4 flex justify-between">
        <div className="flex items-center">
          <Logo />
        </div>

        <div className="flex gap-4">
          <DarkModeToggle />
          <SearchBar />
          <Button>登录</Button>
        </div>
      </div>
    </header>
  );
}
