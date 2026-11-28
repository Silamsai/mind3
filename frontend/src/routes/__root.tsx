import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useLocation,
  HeadContent,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import { Header, Footer, MobileTabBar } from "../components/site-chrome";
import { ChatWidget } from "../components/chat-widget";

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

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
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

export const Route = createRootRoute({
  // Static tags (charset, viewport, favicon, fonts) live in index.html.
  // Each page sets its own title/description via head(); HeadContent applies them.
  head: () => ({
    meta: [
      { title: "Mind3.ai Solutions" },
      { name: "description", content: "Web, app, data analytics and server solutions." },
      { property: "og:title", content: "Mind3.ai Solutions" },
      { property: "og:description", content: "Web, app, data analytics and server solutions." },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  // The admin portal has its own layout: no public header, footer or chatbot.
  const isAdmin = useLocation({ select: (l) => l.pathname === "/admin" || l.pathname.startsWith("/admin/") });

  if (isAdmin) {
    return (
      <>
        <HeadContent />
        <Outlet />
      </>
    );
  }

  return (
    <>
      <HeadContent />
      <Header />
      {/* On phones, leave room at the bottom for the app-style tab bar */}
      <div className="pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
      <MobileTabBar />
      <ChatWidget />
    </>
  );
}
