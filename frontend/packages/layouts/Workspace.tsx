import { useEffect, useRef, useState } from "react";
import { HashRouter, Routes, Route, NavLink, Link } from "react-router";
import { Explorer } from "../ui/Explorer";
import { Theme, Icon } from "../ui/shared";
import { siteUrl } from "../config/urls";
import "./studio.css";

type Page = { group: string; label: string; path: string; icon: string };
type Guide = { heading: string; description: string; steps: string[][] };
type Config = {
  title: string;
  id: string;
  pages: Page[];
  cards: string[];
  guide: Guide;
};
const home: Page = {
  group: "Workspace",
  label: "Overview",
  path: "",
  icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
};
const preferences: Page[] = [
  {
    group: "Preferences",
    label: "Settings",
    path: "settings",
    icon: "M12 3l8 5v8l-8 5-8-5V8zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  },
  {
    group: "Preferences",
    label: "Help",
    path: "help",
    icon: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3l-1 1v1m0 3v.1",
  },
];
function Navigation({
  close,
  title,
  pages,
}: Pick<Config, "title" | "pages"> & { close?: () => void }) {
  return (
    <nav aria-label={title}>
      {pages.map((p, i) => (
        <div key={p.path}>
          {p.group !== pages[i - 1]?.group && <small>{p.group}</small>}
          <NavLink
            end
            title={p.label}
            aria-label={p.label}
            to={"/" + p.path}
            onClick={close}
          >
            <Icon path={p.icon} />
            <span>{p.label}</span>
          </NavLink>
        </div>
      ))}
    </nav>
  );
}

function Overview({ title, guide, pages, cards }: Config) {
  return (
    <>
      <div className="studioTitle">
        <h1>{title}</h1>
        <span>Preview</span>
      </div>
      <p>Workspace overview</p>
      <div className="studioCards">
        {cards.map((id) => {
          const p = pages.find((page) => page.path === id)!;
          return (
            <Link key={id} to={"/" + id}>
              <Icon path={p.icon} />
              <strong>{p.label}</strong>
              <span>Coming soon</span>
            </Link>
          );
        })}
      </div>
      <section className="studioGuide">
        <h2>{guide.heading}</h2>
        <p>{guide.description}</p>
        <div>
          {guide.steps.map(([label, copy], i) => (
            <article key={label}>
              <b>0{i + 1}</b>
              <h3>{label}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="studioActivity">
        <h2>Recent activity</h2>
        <p>No activity in this preview.</p>
      </section>
    </>
  );
}
function Studio(config: Config) {
  const { title, pages, id } = config;
  const storageKey = id + ".sidebar";
  const [mini, setMini] = useState(
    () => localStorage.getItem(storageKey) === "mini",
  );
  const drawer = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const results = pages.filter((p) =>
    p.label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  function find() {
    setQuery("");
    search.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        drawer.current?.close();
        find();
      }
    }
    const desktop = matchMedia("(min-width:768px)");
    function resize() {
      if (desktop.matches) drawer.current?.close();
    }
    desktop.addEventListener("change", resize);
    window.addEventListener("keydown", shortcut);
    return () => {
      desktop.removeEventListener("change", resize);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);
  const collapse = mini ? "Expand sidebar" : "Collapse sidebar";
  return (
    <div className={"studio " + (mini ? "mini" : "")}>
      <header>
        <Explorer current={title} />
        <button
          className="d-md-none"
          aria-label="Navigation"
          onClick={() => drawer.current?.showModal()}
        >
          <Icon path="M3 6h18M3 12h18M3 18h18" />
        </button>
        <Link className="studioName" to="/">
          {title}
        </Link>
        <button
          className="studioSearch"
          aria-label="Search pages"
          onClick={find}
        >
          <Icon path="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6" />
          <span>Search pages</span>
          <kbd>Ctrl K</kbd>
        </button>
        <Theme />
        <Link
          className="d-none d-md-flex"
          to="/settings"
          aria-label="Settings preview"
        >
          <Icon path="M12 3l8 5v8l-8 5-8-5V8zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0" />
        </Link>
        <button
          popoverTarget="account"
          className="avatar"
          aria-label="Workspace profile"
        >
          G
        </button>
        <div id="account" popover="auto">
          <strong>Guest workspace</strong>
          <p>Preview only. Sign-in is coming soon.</p>
        </div>
      </header>
      <div className="studioBody">
        <aside>
          <button
            title={collapse}
            aria-label={collapse}
            aria-expanded={!mini}
            onClick={() => {
              localStorage.setItem(storageKey, mini ? "full" : "mini");
              setMini(!mini);
            }}
          >
            <Icon path="M3 4h18v16H3zM9 4v16" />
          </button>
          <Navigation title={title} pages={pages} />
        </aside>
        <main>
          <Routes>
            <Route index element={<Overview {...config} />} />
            {pages.slice(1).map((p) => (
              <Route
                key={p.path}
                path={p.path}
                element={<Preview title={p.label} />}
              />
            ))}
            <Route path="*" element={<h1>Page not found</h1>} />
          </Routes>
        </main>
      </div>
      <dialog className="drawer" ref={drawer} aria-label="Navigation">
        <button onClick={() => drawer.current?.close()}>Close</button>
        <Navigation
          title={title}
          pages={pages}
          close={() => drawer.current?.close()}
        />
      </dialog>
      <dialog ref={search} aria-label="Page search">
        <div className="d-flex gap-2">
          <input
            className="form-control"
            aria-label="Page name"
            placeholder="Search pages"
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={() => search.current?.close()}>Close</button>
        </div>
        {results.map((p) => (
          <Link
            className="result"
            key={p.path}
            to={"/" + p.path}
            onClick={() => search.current?.close()}
          >
            {p.label}
          </Link>
        ))}
        {!results.length && <p>No matching pages.</p>}
      </dialog>
    </div>
  );
}
export function Workspace(config: Config) {
  return (
    <HashRouter>
      <Studio {...config} pages={[home, ...config.pages, ...preferences]} />
    </HashRouter>
  );
}
export function Preview({ title }: { title: string }) {
  return (
    <section className="empty">
      <h1>{title}</h1>
      <p>This workspace is a preview. Product features are coming later.</p>
      <a href={siteUrl("marketing") + "#products"}>View all products</a>
    </section>
  );
}
