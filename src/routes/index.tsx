import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Plus } from 'lucide-react';
import { GameCard } from '@/components/game-card';
import { PostCard } from '@/components/post-card';
import { Button } from '@/components/ui/button';
import { SearchBar } from '@/components/ui/search-bar';
import { GAMES, POSTS } from '@/mock/mock-data';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  return (
    <main>
      <Hero />
      {/* <Games /> */}
      <Posts />
    </main>
  );
}

function Hero() {
  return (
    <section className="text-center p-16">
      <div className="max-w-lg mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">UMi游研社</h1>
          <p>
            UMi游研社的游戏开发知识库，旨在提供一个集中的高价值信息中介，也许你可以在这里找到很多普通互联网上很难遇到的东西！
          </p>
        </header>

        <SearchBar />
      </div>
    </section>
  );
}

function Games() {
  return (
    <section className="p-8 mb-8">
      <div className="main-container @container">
        <header className="flex gap-8 mb-4">
          <h2 className="text-2xl font-bold mb-4">游戏推荐</h2>
          <Link to="/games/new">
            <Button>
              <Plus />
              推荐一款游戏！
            </Button>
          </Link>

          <Link to="/games">
            <Button variant="link">
              全部推荐游戏
              <ArrowRight />
            </Button>
          </Link>
        </header>

        <ul className="grid grid-cols-3 gap-2 @xl:grid-cols-6">
          {GAMES.slice(0, 6).map((game) => (
            <li key={game.id}>
              <GameCard game={game} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Posts() {
  return (
    <section className="p-8">
      <div className="main-container @container">
        <header className="flex gap-8 mb-4">
          <h2 className="text-2xl font-bold mb-4">UMi知识库</h2>
          <Link to="/posts/new">
            <Button>
              <Plus />
              发表一篇文章！
            </Button>
          </Link>

          <Link to="/posts">
            <Button variant="link">
              全部文章
              <ArrowRight />
            </Button>
          </Link>
        </header>

        <ol className="flex flex-col gap-2">
          {POSTS.slice(0, 6)
            .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
            .map((post) => (
              <li key={post.id}>
                <PostCard post={post} />
              </li>
            ))}
        </ol>
      </div>
    </section>
  );
}
