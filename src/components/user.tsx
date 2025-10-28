import type { Author } from '@/mock/mock-data';
import { Avatar, AvatarImage } from './ui/avatar';

interface Props {
  author: Author;
}

export function AvatarName({ author }: Props) {
  return (
    <div className="flex items-center gap-2">
      <Avatar className="rounded-lg size-6">
        <AvatarImage src={author.avatarUrl} alt="" />
      </Avatar>
      <p className="text-sm text-gray-500">{author.name}</p>
    </div>
  );
}
