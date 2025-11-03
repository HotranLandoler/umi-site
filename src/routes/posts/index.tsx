import { createFileRoute, Link } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { PostCard } from '@/components/post-card';
import { Button } from '@/components/ui/button';
import { SearchBar } from '@/components/ui/search-bar';
import { POSTS } from '@/mock/mock-data';

export const Route = createFileRoute('/posts/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="px-main">
      <div className="main-container @container">
        <header className="flex gap-8 mb-4">
          <h1 className="text-3xl font-bold mb-4 shrink-0">UMi知识库</h1>
          <Link to="/posts/new">
            <Button>
              <Plus />
              发表一篇文章！
            </Button>
          </Link>
          <SearchBar />
        </header>

        <ol className="flex flex-col gap-2">
          {POSTS.map((post) => (
            <li key={post.id}>
              <PostCard post={post} />
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
