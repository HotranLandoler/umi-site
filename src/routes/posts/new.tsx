import { ClientOnly, createFileRoute } from '@tanstack/react-router';
import { CheckIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { z } from 'zod';
import {
  Tags,
  TagsContent,
  TagsEmpty,
  TagsGroup,
  TagsInput,
  TagsItem,
  TagsList,
  TagsTrigger,
  TagsValue,
} from '@/components/ui/shadcn-io/tags';
import { TAGS } from '@/mock/mock-data';

export const Route = createFileRoute('/posts/new')({
  component: RouteComponent,
});

const formSchema = z.object({
  title: z
    .string()
    .nonempty('文章标题不可为空')
    .max(128, '文章标题不可超过128个字符'),
  tagIds: z.array(z.uuidv7()),
  content: z.string(),
});
const defaultTags = TAGS;

function RouteComponent() {
  return (
    <main className="px-main">
      <div className="small-container">
        <h1 className="text-2xl font-bold mb-8">发表文章</h1>
        <PostForm />
      </div>
    </main>
  );
}

function PostForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [newTag, setNewTag] = useState<string>('');
  const [tags, setTags] =
    useState<{ id: string; label: string }[]>(defaultTags);
  const handleRemove = (value: string) => {
    if (!selected.includes(value)) {
      return;
    }
    console.log(`removed: ${value}`);
    setSelected((prev) => prev.filter((v) => v !== value));
  };
  const handleSelect = (value: string) => {
    if (selected.includes(value)) {
      handleRemove(value);
      return;
    }
    console.log(`selected: ${value}`);
    setSelected((prev) => [...prev, value]);
  };
  const handleCreateTag = () => {
    console.log(`created: ${newTag}`);
    setTags((prev) => [
      ...prev,
      {
        id: newTag,
        label: newTag,
      },
    ]);
    setSelected((prev) => [...prev, newTag]);
    setNewTag('');
  };
  return (
    <Tags>
      <TagsTrigger>
        {selected.map((tag) => (
          <TagsValue key={tag} onRemove={() => handleRemove(tag)}>
            {tags.find((t) => t.id === tag)?.label}
          </TagsValue>
        ))}
      </TagsTrigger>
      <TagsContent>
        <TagsInput onValueChange={setNewTag} placeholder="搜索或新建Tag..." />
        <TagsList>
          <TagsEmpty>
            <button
              className="mx-auto flex cursor-pointer items-center gap-2"
              onClick={handleCreateTag}
              type="button">
              <PlusIcon className="text-muted-foreground" size={14} />
              新建Tag: {newTag}
            </button>
          </TagsEmpty>
          <TagsGroup>
            {tags.map((tag) => (
              <TagsItem key={tag.id} onSelect={handleSelect} value={tag.id}>
                {tag.label}
                {selected.includes(tag.id) && (
                  <CheckIcon className="text-muted-foreground" size={14} />
                )}
              </TagsItem>
            ))}
          </TagsGroup>
        </TagsList>
      </TagsContent>
    </Tags>
  );
}
