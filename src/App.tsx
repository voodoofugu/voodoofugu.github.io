import React from "react";
import type { MorphScrollHandle, MorphScrollProps } from "morphing-scroll";

import { DevToolsPage, devTools, isExtension } from "./DevToolsPage";
import ChromeScroll from "./ChromeScroll";
import { libraries, libraryBySlug, type Library } from "./libraries";

type Theme = "system" | "light" | "dark";

const themes = ["system", "light", "dark"] as const;

function useRoute() {
  const readRoute = () => {
    const slug = window.location.hash.replace(/^#\/?/, "");
    return libraryBySlug.has(slug) ? slug : "overview";
  };
  const [route, setRoute] = React.useState(readRoute);

  React.useEffect(() => {
    const update = () => setRoute(readRoute());
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return route;
}

function useTheme() {
  const [theme, setTheme] = React.useState<Theme>(() => {
    const stored = localStorage.getItem("voodoofugu-theme");
    return stored === "light" || stored === "dark" ? stored : "system";
  });

  React.useEffect(() => {
    if (theme === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    localStorage.setItem("voodoofugu-theme", theme);
  }, [theme]);

  return [theme, setTheme] as const;
}

function ThemeControl({
  theme,
  setTheme,
}: {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}) {
  const element = React.useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = React.useState(false);

  const selectAt = (clientX: number) => {
    const bounds = element.current?.getBoundingClientRect();
    if (!bounds?.width) return;
    const offset = Math.max(
      0,
      Math.min(bounds.width - 1, clientX - bounds.left),
    );
    const index = Math.min(
      themes.length - 1,
      Math.floor(offset / (bounds.width / themes.length)),
    );
    setTheme(themes[index]);
  };

  const release = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  };

  return (
    <div
      aria-label="Color theme"
      className="theme-control"
      data-dragging={dragging || undefined}
      onLostPointerCapture={() => setDragging(false)}
      onPointerCancel={release}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
        selectAt(event.clientX);
      }}
      onPointerMove={(event) => dragging && selectAt(event.clientX)}
      onPointerUp={release}
      ref={element}
    >
      {themes.map((value) => (
        <button
          aria-pressed={theme === value}
          key={value}
          onClick={() => setTheme(value)}
          type="button"
        >
          {value}
        </button>
      ))}
    </div>
  );
}

function Logo({ library }: { library: Pick<Library, "logo"> }) {
  return (
    <span
      aria-hidden="true"
      className="library-logo"
      style={{
        maskImage: `url("${library.logo}")`,
        WebkitMaskImage: `url("${library.logo}")`,
      }}
    />
  );
}

function ExternalLink({
  href,
  children,
}: React.PropsWithChildren<{ href: string }>) {
  return (
    <a href={href} rel="noreferrer" target="_blank">
      {children}
    </a>
  );
}

const groups = [
  { name: "Libraries", projects: libraries, action: "Explore library" },
  { name: "Extensions", projects: [devTools], action: "Try extension" },
];
function projectUrl(project: Library | typeof devTools) {
  return "url" in project ? project.url : "/#/" + project.slug;
}

function Overview() {
  return (
    <>
      <section className="hero">
        <h1>Libraries and extensions for interactive interfaces.</h1>
        <p className="hero-copy">
          Build interfaces with independent libraries for scrolling, state and
          DOM rendering. Inspect them in Chrome with Nexus DevTools.
        </p>
      </section>

      {groups.map(({ name, projects, action }) => (
        <section key={name} aria-label={name} className="catalog-section">
          <div className="section-heading">
            <h2>{name}</h2>
          </div>
          <div className="library-grid">
            {projects.map((library) => (
              <a
                className="library-card"
                href={projectUrl(library)}
                key={library.slug}
                style={
                  { "--project-accent": library.accent } as React.CSSProperties
                }
              >
                <div className="card-topline">
                  <Logo library={library} />
                  <span>{library.category}</span>
                </div>
                <h3>{library.name}</h3>
                <p>{library.description}</p>
                <span className="card-action">{action}</span>
              </a>
            ))}
          </div>
        </section>
      ))}

      <section aria-labelledby="system-title" className="system-section">
        <div className="section-heading">
          <p className="eyebrow">how they fit</p>
          <h2 id="system-title">Independent tools, shared direction</h2>
        </div>
        <div className="system-map">
          <div>
            <strong>Interaction</strong>
            <span>morphing-scroll uses keytask for controlled frame work.</span>
          </div>
          <div>
            <strong>Application state</strong>
            <span>
              nexus-state tracks updates; nexus-dom renders from shared stores.
            </span>
          </div>
          <div>
            <strong>UI surfaces</strong>
            <span>
              styled-atom and demo-workbench own dynamic presentation.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

function LibraryPage({ library }: { library: Library }) {
  return (
    <article
      className="library-page"
      style={{ "--project-accent": library.accent } as React.CSSProperties}
    >
      <div className="library-hero">
        <Logo library={library} />
        <div>
          <p className="eyebrow">{library.category}</p>
          <h1>{library.name}</h1>
        </div>
      </div>

      <p className="library-lead">{library.description}</p>
      <p className="library-details">{library.details}</p>

      <ul className="feature-list">
        {library.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <nav aria-label={`${library.name} links`} className="library-actions">
        {library.docs && (
          <ExternalLink href={library.docs}>Documentation</ExternalLink>
        )}
        <ExternalLink href={library.npm}>npm</ExternalLink>
        <ExternalLink href={library.github}>GitHub</ExternalLink>
      </nav>
    </article>
  );
}

function revealActiveProject(link: HTMLAnchorElement | null) {
  const nav = link?.closest(".side-nav");
  if (!link || !nav) return;
  const observer = new ResizeObserver(() => {
    if (nav.scrollWidth <= nav.clientWidth) return;
    const rect = link.getBoundingClientRect();
    const bounds = nav.getBoundingClientRect();
    if (rect.left < bounds.left || rect.right > bounds.right) {
      nav.scrollLeft += rect.left - bounds.left - 16;
    }
  });
  observer.observe(nav);
  observer.observe(link);
  return () => observer.disconnect();
}

function App() {
  const route = useRoute();
  const [theme, setTheme] = useTheme();
  const selected =
    isExtension || route === "overview" ? undefined : libraryBySlug.get(route);
  const selectedSlug = isExtension ? devTools.slug : selected?.slug;
  const page = React.useRef<MorphScrollHandle>(null);
  const shell = React.useRef<HTMLDivElement>(null);
  const updateScrollState = React.useCallback<
    NonNullable<MorphScrollProps["onScrollPosition"]>
  >((_left, top) => {
    shell.current?.toggleAttribute("data-scrolled", top > 8);
  }, []);

  React.useEffect(() => {
    page.current?.scrollTo(0, { duration: 0 });
    if (isExtension) return;
    document.title = selected
      ? `${selected.name} · voodoofugu libraries`
      : "voodoofugu · libraries and extensions";
  }, [selected]);

  return (
    <div className="app-shell" ref={shell}>
      <header className="top-bar">
        <div className="top-bar-inner">
          <a className="brand" href="/#/">
            <span aria-hidden="true" className="brand-mark">
              &lt;/&gt;
            </span>
            <span className="brand-name">voodoofugu</span>
            <small>catalog</small>
          </a>
          <ThemeControl setTheme={setTheme} theme={theme} />
        </div>
      </header>

      <main className="page-scroll">
        <ChromeScroll
          controls={{ keys: true }}
          onScrollPosition={updateScrollState}
          ref={page}
        >
          <div className="scroll-content">
            <div className="page-layout">
              <aside aria-label="Catalog navigation" className="side-nav">
                <nav>
                  <a
                    aria-current={
                      !isExtension && !selected ? "page" : undefined
                    }
                    className={!isExtension && !selected ? "active" : undefined}
                    ref={!isExtension && !selected ? revealActiveProject : undefined}
                    href="/#/"
                  >
                    <span>Overview</span>
                  </a>
                  {groups.map(({ name, projects }) => (
                    <React.Fragment key={name}>
                      <strong>{name}</strong>
                      {projects.map((library) => (
                        <a
                          aria-current={
                            selectedSlug === library.slug
                              ? "page"
                              : undefined
                          }
                          className={
                            selectedSlug === library.slug
                              ? "active"
                              : undefined
                          }
                          ref={selectedSlug === library.slug ? revealActiveProject : undefined}
                          href={projectUrl(library)}
                          key={library.slug}
                          style={
                            {
                              "--project-accent": library.accent,
                            } as React.CSSProperties
                          }
                        >
                          <Logo library={library} />
                          <span>{library.name}</span>
                        </a>
                      ))}
                    </React.Fragment>
                  ))}
                </nav>
              </aside>

              <div className="page-content">
                {isExtension ? (
                  <DevToolsPage />
                ) : selected ? (
                  <LibraryPage library={selected} />
                ) : (
                  <Overview />
                )}
              </div>
            </div>

            <footer className="site-footer">
              <div className="site-footer-inner">
                <span>© {new Date().getFullYear()} Georg Schilin</span>
                <nav aria-label="External links">
                  <ExternalLink href="https://github.com/voodoofugu">
                    github
                  </ExternalLink>
                  <ExternalLink href="https://www.npmjs.com/~voodoofugu">
                    npm
                  </ExternalLink>
                  <ExternalLink href="https://resume.voodoofugu.com/?lang=ru">
                    author
                  </ExternalLink>
                </nav>
              </div>
            </footer>
          </div>
        </ChromeScroll>
      </main>
    </div>
  );
}

export default App;
