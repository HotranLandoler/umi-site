import { createServerFn } from '@tanstack/react-start';
import { getCookie, setCookie } from '@tanstack/react-start/server';
import { z } from 'zod';

const storageKey = 'umi-site-dark-mode-preference';

const darkModeValidator = z.union([z.literal('light'), z.literal('dark')]);
export type DarkMode = z.infer<typeof darkModeValidator>;

export const getDarkModeServerFn = createServerFn().handler(
  async function readFromCookie(): Promise<DarkMode> {
    return (getCookie(storageKey) as DarkMode) ?? 'light';
  },
);

export const setDarkModeServerFn = createServerFn({ method: 'POST' })
  .inputValidator(darkModeValidator)
  .handler(async function writeToCookie({ data }) {
    setCookie(storageKey, data);
  });
