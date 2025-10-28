import { createFileRoute } from '@tanstack/react-router';
import { GameCard } from '@/components/game-card';
import { GAMES } from '@/mock/mock-data';

export const Route = createFileRoute('/games/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="px-main">
      <div className="main-container @container">
        <header className="flex gap-8 mb-4">
          <h1 className="text-3xl font-bold mb-4">游戏推荐</h1>
        </header>

        <ul className="grid grid-cols-3 gap-2 @xl:grid-cols-6">
          {GAMES.map((game) => (
            <li key={game.id}>
              <GameCard game={game} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
