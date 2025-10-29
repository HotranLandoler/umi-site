import {
  BoldItalicUnderlineToggles,
  headingsPlugin,
  linkPlugin,
  listsPlugin,
  MDXEditor,
  type MDXEditorMethods,
  markdownShortcutPlugin,
  quotePlugin,
  toolbarPlugin,
  UndoRedo,
} from '@mdxeditor/editor';
// import '@mdxeditor/editor/style.css';
import { useForm } from '@tanstack/react-form';
import { ClientOnly, createFileRoute } from '@tanstack/react-router';
import React from 'react';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export const Route = createFileRoute('/games/new')({
  component: NewGame,
});

const formSchema = z.object({
  name: z
    .string()
    .nonempty('游戏名称不可为空')
    .max(32, '游戏名称不可超过32个字符'),
  imageUrl: z.string(),
  content: z.string(),
});

function NewGame() {
  const form = useForm({
    defaultValues: {
      name: '',
      imageUrl: '',
      content: '',
    },
    validators: {
      onSubmit: formSchema,
    },
    async onSubmit({ value }) {
      console.log(JSON.stringify(value));
    },
  });
  const mdxEditor = React.useRef<MDXEditorMethods>(null);

  return (
    <main className="px-main">
      <div className="main-container">
        <h1 className="text-2xl font-bold mb-8">推荐一款游戏</h1>
        <form
          className="flex flex-col gap-6"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field name="name">
              {function NameField(field) {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>游戏名称</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      autoComplete="off"
                      aria-invalid={isInvalid}
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </form.Field>
          </FieldGroup>

          <FieldGroup>
            <form.Field name="imageUrl">
              {function ImageField(field) {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>封面图片</FieldLabel>
                    <Input
                      className="cursor-pointer"
                      id={field.name}
                      type="file"
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </form.Field>
          </FieldGroup>

          <FieldGroup>
            <form.Field name="content">
              {function ContentField(field) {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>正文</FieldLabel>

                    <ClientOnly fallback={<span>Loading</span>}>
                      <MDXEditor
                        ref={mdxEditor}
                        contentEditableClassName="contentEditable prose dark:prose-invert"
                        markdown={field.state.value}
                        plugins={[
                          headingsPlugin(),
                          listsPlugin(),
                          linkPlugin(),
                          quotePlugin(),
                          markdownShortcutPlugin(),
                          toolbarPlugin({
                            toolbarClassName: 'toolbar',
                            toolbarContents: () => (
                              <>
                                <UndoRedo />
                                <BoldItalicUnderlineToggles />
                              </>
                            ),
                          }),
                        ]}
                        onChange={(content) => {
                          console.log(content);
                        }}
                        aria-invalid={isInvalid}
                      />
                    </ClientOnly>

                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            </form.Field>
          </FieldGroup>

          <Button className="max-w-48" type="submit">
            发布
          </Button>
        </form>
      </div>
    </main>
  );
}
