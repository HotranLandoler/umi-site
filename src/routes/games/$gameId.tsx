import { createFileRoute } from '@tanstack/react-router';
import { AvatarName } from '@/components/user';
import { GAMES, type GameRecommendation } from '@/mock/mock-data';

export const Route = createFileRoute('/games/$gameId')({
  component: RouteComponent,
  loader: async function loadGame({
    params,
  }): Promise<GameRecommendation | undefined> {
    return GAMES.find((game) => game.id === params.gameId);
  },
});

function RouteComponent() {
  const game = Route.useLoaderData();
  if (!game) {
    return <div>404</div>;
  }

  return (
    <main className="px-main">
      <article className="main-container">
        <div className="w-full max-h-32 overflow-hidden rounded-md mb-4">
          <img
            className="w-full object-center"
            src={game.coverImageUrl}
            alt={game.name}
          />
        </div>
        <header className="flex items-center mb-8">
          <h1 className="font-bold text-3xl">{game.name}</h1>
          <span className="ml-auto flex gap-2 items-center">
            <AvatarName author={game.author} />
            推荐于
            <time className="text-sm text-muted-foreground">
              {game.createdAt.toLocaleString()}
            </time>
          </span>
        </header>
        {game.content}
      </article>
    </main>
  );
}
