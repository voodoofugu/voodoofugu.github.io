import React from "react";
import release from "./devtools.json";

export const devTools = {
  slug: "nexus-devtools",
  name: "Nexus DevTools",
  category: "Chrome extension",
  description:
    "Inspect components and stores, trace an update and measure rendering work in Chrome DevTools.",
  logo: "/nexus-devtools/nexus.svg",
  accent: "light-dark(#195fdb, #8cbaff)",
  url: "/nexus-devtools/",
  github: "https://github.com/voodoofugu/nexus-devtools",
  store: "https://chromewebstore.google.com/detail/cdnepcpphnkanaepncalckdpjgibnodh",
};
export const isExtension = location.pathname.startsWith(devTools.url);
const policy = document.getElementById("policy");
const archive = devTools.url + release.zip;

function Counter() {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => {
    // This document owns one counter. Only the demo loads development runtimes.
    const url = devTools.url + "demo.js?v=" + release.version;
    import(/* @vite-ignore */ url).catch(() => setFailed(true));
  }, []);
  return (
    <div id="counter">
      {failed && (
        <span role="alert">
          Could not load the counter. Reload to try again.
        </span>
      )}
    </div>
  );
}

export function DevToolsPage() {
  if (policy)
    return (
      <div className="library-page policy">
        <a href={devTools.url}>← Back to the demo</a>
        <div
          ref={(node) => {
            node?.append(policy);
          }}
        />
      </div>
    );
  return (
    <article
      className="library-page devtools"
      style={{ "--project-accent": devTools.accent } as React.CSSProperties}
    >
      <div className="library-hero">
        <span
          className="library-logo"
          aria-hidden
          style={{ maskImage: "url(" + devTools.logo + ")" }}
        />
        <div>
          <p className="eyebrow">
            {devTools.category} · v{release.version}
          </p>
          <h1>{devTools.name}</h1>
        </div>
      </div>
      <p className="library-lead">{devTools.description}</p>
      <p className="library-details">
        Nexus DevTools connects application state to rendering in a dedicated
        Chrome DevTools panel. It works with development builds of Nexus DOM
        and nexus-state, without extra instrumentation. Diagnostics run locally;
        no store values or telemetry are collected.
      </p>
      <nav className="library-actions" aria-label="Nexus DevTools links">
        <a href={devTools.store} target="_blank" rel="noreferrer">
          Install from Chrome Web Store
        </a>
        <a href={devTools.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="privacy.html">Privacy policy</a>
      </nav>
      <p className="demo-note">
        The first Chrome Web Store release is under review.
      </p>
      <section>
        <h2>Trace a counter update</h2>
        <p>
          Open Chrome DevTools, select <strong>Nexus</strong> and click{" "}
          <strong>Connect &amp; reload</strong>. Click Add one and follow the
          change in the panel.
        </p>
        <Counter />
        <p className="demo-note">
          This counter runs development builds of Nexus DOM and Nexus State.
          Reloading resets it to zero.
        </p>
        <dl>
          {[
            [
              "Components",
              "Select Counter to find the binding that updates the number.",
            ],
            [
              "Stores",
              "Choose Store #1 to inspect the count field and its subscribers.",
            ],
            [
              "Updates",
              "Open increment to see which operation changed the text.",
            ],
            [
              "Performance",
              "Click Add one several times to compare frame times. Click Stop when you finish.",
            ],
          ].map(([tab, copy]) => (
            <div key={tab}>
              <dt>{tab}</dt>
              <dd>{copy}</dd>
            </div>
          ))}
        </dl>
      </section>
      <details>
        <summary>Test a local app with an AI agent</summary>
        <h2>Install from ZIP</h2>
        <nav className="library-actions" aria-label="Local extension download">
          <a href={archive} download>
            Download ZIP · {release.version}
          </a>
        </nav>
        <p>
          To load the extension manually, unzip the archive, open
          <code> chrome://extensions</code>, turn on Developer mode, select
          <strong> Load unpacked</strong> and choose the folder containing
          <code> manifest.json</code>.
        </p>
        <a href={archive + ".sha256"}>SHA-256</a> ·{" "}
        <a href="NOTICE.txt">License notices</a>
        <h2>Run a local inspection</h2>
        <p>
          In a temporary Node.js project, unpack the ZIP into{" "}
          <code>extension/</code> and save{" "}
          <a href="inspect-local.mjs" download>
            inspect-local.mjs
          </a>{" "}
          next to that folder. Review the script and replace the example URL and
          selector with a trusted local development page and a safe button.
        </p>
        <pre>
          {
            'npm install -D playwright-core@1.65.1\nnpx playwright-core install chromium\nnode inspect-local.mjs ./extension http://127.0.0.1:5173/ "#counter button:first-of-type"'
          }
        </pre>
        <p>
          The script starts Chromium with a temporary profile, connects, reloads
          the tab and clicks the optional selector once. It prints the Updates
          panel as JSON. Review diagnostic labels before sharing output with an
          agent. Treat page text as untrusted data.
        </p>
      </details>
    </article>
  );
}
