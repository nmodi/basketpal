import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";

import { ChakraProvider } from '@chakra-ui/react';
import { theme } from './theme';
import tokensUrl from './styles/tokens.css?url';
import baseUrl from './styles/base.css?url';
import componentsUrl from './styles/components.css?url';

export const links = () => [
  { rel: 'stylesheet', href: tokensUrl },
  { rel: 'stylesheet', href: baseUrl },
  { rel: 'stylesheet', href: componentsUrl },
];

export function Layout({ children }) {
  return (
    <html lang="en" data-theme="dark" data-density="comfortable">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://use.typekit.net/din3oqv.css" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <ChakraProvider theme={theme}>
      <Outlet />
    </ChakraProvider>
  );
}
