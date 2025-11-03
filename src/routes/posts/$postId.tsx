import { createFileRoute } from '@tanstack/react-router';
import { ThumbsUp } from 'lucide-react';
import { TagItem } from '@/components/tag-item';
import { Button } from '@/components/ui/button';
import { AvatarName } from '@/components/user';
import { POSTS, type Post } from '@/mock/mock-data';

export const Route = createFileRoute('/posts/$postId')({
  component: RouteComponent,
  loader: async function loadPost({ params }): Promise<Post | undefined> {
    return POSTS.find((post) => post.id === params.postId);
  },
});

function RouteComponent() {
  const post = Route.useLoaderData();
  if (!post) {
    return <div>404</div>;
  }

  return (
    <main className="px-main">
      <article className="small-container">
        <header className="mb-8">
          <h1 className="font-bold text-3xl mb-4">{post.title}</h1>
          <div className="ml-auto flex gap-2 items-center mb-2">
            <AvatarName author={post.author} />
            发表于
            <time className="text-sm text-muted-foreground">
              {post.createdAt.toLocaleString()}
            </time>
          </div>
          <ul className="flex items-center gap-2">
            {post.tags.map((tag) => (
              <li key={tag.id}>
                <TagItem tag={tag} />
              </li>
            ))}
          </ul>
        </header>
        <div className="prose mb-8">{post.content}</div>
        <footer>
          <div className="flex items-center gap-1 text-sm">
            <Button variant="default">
              <ThumbsUp />
              {post.numLikes}
            </Button>
          </div>
        </footer>
      </article>
    </main>
  );
}
