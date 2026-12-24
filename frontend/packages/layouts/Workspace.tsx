import { NavLink, Outlet } from "react-router";
import { useState } from "react";
import { Brand, Theme, Icon } from "../ui/shared";
import { siteUrl } from "../config/urls";
export function Workspace({
  title,
  pages,
}: {
  title: string;
  pages: { label: string; path: string }[];
}) {
  const [open, set] = useState(false);
  return (
    <div className="workspace">
      <header className="bar border-bottom px-3 px-md-4">
        <Brand />
        <Theme />
        <button
          className="toggle"
          aria-label="Navigation"
          aria-expanded={
            window.matchMedia("(max-width:767px)").matches ? open : !open
          }
          aria-controls="sidebar"
          onClick={() => set(!open)}
        >
          <Icon path="M3 6h18M3 12h18M3 18h18" />
        </button>
      </header>
      <div className={"shell " + (open ? "changed" : "")}>
        <nav id="sidebar" className="border-end" aria-label={title}>
          <small>{title}</small>
          <NavLink end to="/" onClick={() => set(false)}>
            Overview
          </NavLink>
          {pages.map((p) => (
            <NavLink key={p.path} to={"/" + p.path} onClick={() => set(false)}>
              {p.label}
            </NavLink>
          ))}
          <a className="mt-auto" href={siteUrl("marketing") + "#products"}>
            All products
          </a>
        </nav>
        <main>
          <div className="bar border-bottom">
            <span>{title}</span>
            <small>PREVIEW</small>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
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
