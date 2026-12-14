import { createElement, lazy, type ComponentType } from "react";
import Home from "./pages/Home";
import { services, type ServiceSlug } from "./data/services";
import { PRIVACY_PATH } from "./data/privacyPolicy";

type Loader = () => Promise<{ default: ComponentType }>;

export type PageComponent = ComponentType & { preload?: () => Promise<void> };

function lazyPage(load: Loader): PageComponent {
  let Loaded: ComponentType | null = null;
  const Lazy = lazy(load);
  const Page: PageComponent = () => (Loaded ? createElement(Loaded) : createElement(Lazy));
  Page.preload = () =>
    load().then((m) => {
      Loaded = m.default;
    });
  return Page;
}

const loadServicePage = () => import("./pages/ServicePage");

function servicePage(slug: ServiceSlug): PageComponent {
  let mod: { default: ComponentType } | null = null;
  return lazyPage(() =>
    loadServicePage().then((m) => {
      mod ??= {
        default: function ServiceRoute() {
          return createElement(m.default, { slug });
        },
      };
      return mod;
    })
  );
}

export type RouteDef = {
  path: string;
  Component: PageComponent;
  indexable: boolean;
  lastmod: string | "release";
  priority: number;
  navLabel?: string;
  module?: string;
};

export const routes: RouteDef[] = [
  { path: "/", Component: Home, indexable: true, lastmod: "2026-12-14", priority: 1.0, navLabel: "Home" },
  {
    path: "/solutions",
    Component: lazyPage(() => import("./pages/Solutions")),
    module: "src/pages/Solutions.tsx",
    indexable: true,
    lastmod: "2026-12-14",
    priority: 0.9,
    navLabel: "Solutions",
  },
  ...services.map<RouteDef>((s) => ({
    path: `/${s.slug}`,
    Component: servicePage(s.slug),
    module: "src/pages/ServicePage.tsx",
    indexable: true,
    lastmod: "2026-12-14",
    priority: 0.9,
  })),
  {
    path: "/industries",
    Component: lazyPage(() => import("./pages/Industries")),
    module: "src/pages/Industries.tsx",
    indexable: true,
    lastmod: "2026-12-14",
    priority: 0.8,
    navLabel: "Industries",
  },
  {
    path: "/about",
    Component: lazyPage(() => import("./pages/About")),
    module: "src/pages/About.tsx",
    indexable: true,
    lastmod: "2026-12-14",
    priority: 0.7,
    navLabel: "About",
  },
  {
    path: "/contact",
    Component: lazyPage(() => import("./pages/Contact")),
    module: "src/pages/Contact.tsx",
    indexable: true,
    lastmod: "2026-12-14",
    priority: 0.8,
    navLabel: "Contact Us",
  },
  {
    path: PRIVACY_PATH,
    Component: lazyPage(() => import("./pages/PrivacyPolicy")),
    module: "src/pages/PrivacyPolicy.tsx",
    indexable: true,
    lastmod: "2026-12-14",
    priority: 0.3,
  },
];

export const NotFoundPage = lazyPage(() => import("./pages/NotFound"));

export const NOT_FOUND_PATH = "/404";
export const NOT_FOUND_MODULE = "src/pages/NotFound.tsx";

export function matchRoute(pathname: string): PageComponent {
  const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : pathname;
  return routes.find((r) => r.path === clean)?.Component ?? NotFoundPage;
}
