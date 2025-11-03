import type { Tag } from '@/mock/mock-data';
import { Badge } from './ui/badge';

export function TagItem({ tag }: { tag: Tag }) {
  return (
    <Badge
      className="inline-flex items-center px-2.5 py-0.5"
      variant="secondary">
      {tag.label}
    </Badge>
  );
}
