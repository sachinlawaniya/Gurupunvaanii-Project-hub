import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-xl text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        {error && (
          <div className="mt-4 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-left overflow-auto max-h-48 text-xs font-mono text-destructive">
            <p className="font-bold mb-1">{error.name}: {error.message}</p>
            {error.stack && (
              <pre className="text-[10px] text-muted-foreground whitespace-pre-wrap">
                {error.stack}
              </pre>
            )}
          </div>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { name: "googlebot", content: "noindex, nofollow" },
      { title: "Guru Punvaanii — Project Experience Center" },
      {
        name: "description",
        content:
          "Explore Guru Punvaanii premium plotted developments, live inventory, master layouts, 3D walkthroughs, and brochures.",
      },
      { name: "author", content: "Guru Punvaanii Properties" },
      { property: "og:site_name", content: "Guru Punvaanii Properties" },
      { property: "og:title", content: "Guru Punvaanii — Project Experience Center" },
      {
        property: "og:description",
        content:
          "Explore Guru Punvaanii premium plotted developments, live inventory, master layouts, 3D walkthroughs, and brochures.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNKjf-qDKnyxxFRAShp81eaURdeCKklC4bR7-tnsMVPBho89-1fY27Tw&s=10" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Guru Punvaanii — Project Experience Center" },
      {
        name: "twitter:description",
        content:
          "Explore Guru Punvaanii premium plotted developments, live inventory, master layouts, 3D walkthroughs, and brochures.",
      },
      { name: "twitter:image", content: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNKjf-qDKnyxxFRAShp81eaURdeCKklC4bR7-tnsMVPBho89-1fY27Tw&s=10" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preload", href: "/gurupunvaanii-logo.png", as: "image" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://ernika-inventory.gurupunvaanii.com" },
      { rel: "preconnect", href: "https://ernika-proximities.gurupunvaanii.com" },
      { rel: "dns-prefetch", href: "https://ernika-inventory.gurupunvaanii.com" },
      { rel: "dns-prefetch", href: "https://ernika-proximities.gurupunvaanii.com" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

import { AuthProvider } from "../lib/auth-context";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isLocalhost =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1" ||
        window.location.hostname.startsWith("192.168.") ||
        window.location.hostname.endsWith(".local") ||
        window.location.search.includes("dev=true") ||
        window.location.search.includes("preview=true") ||
        window.location.search.includes("inspect=true") ||
        Boolean((import.meta as any).env?.DEV);

      if (isLocalhost) {
        document.documentElement.classList.add("is-localhost");
        document.body.classList.add("is-localhost");
      }
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </AuthProvider>
    </QueryClientProvider>
  );
}
