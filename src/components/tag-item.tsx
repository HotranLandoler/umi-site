import type { Tag } from '@/mock/mock-data';

export function TagItem({ tag }: { tag: Tag }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
      {tag.name}
    </span>
  );
}
