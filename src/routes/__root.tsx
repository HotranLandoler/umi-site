import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { MainFooter } from '@/components/main-footer';
import { MainHeader } from '@/components/main-header';
import icon from '../assets/icon.svg';
import appCss from '../main.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'UMi游研社',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: icon },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        <MainHeader />
        {children}
        <MainFooter />
        <Scripts />
      </body>
    </html>
  );
}
