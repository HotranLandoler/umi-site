import { useForm } from '@tanstack/react-form';
import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { GameRecommendation } from '@/mock/mock-data';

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
        </form>
      </div>
    </main>
  );
}
