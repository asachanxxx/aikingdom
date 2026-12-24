import { NavLink, useParams, Link, Navigate } from "react-router";
import { useState } from "react";
import { Brand, Theme, products, Icon } from "../ui/shared";
export default function App() {
  const { slug } = useParams();
  const [open, set] = useState(false);
  const product = products.find(([id]) => id === slug);
  if (!product) return <Navigate replace to="/app/rag-studio" />;
  const [, name, desc, path] = product;
  return (
    <div className="workspace">
      <header className="bar border-bottom px-3 px-md-4">
        <Brand />
        <Theme />
        <button
          className="toggle"
          aria-label="Products"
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
        <nav
          id="sidebar"
          className="border-end"
          aria-label="Product navigation"
        >
          <small>PRODUCTS</small>
          {products.map(([id, label, , icon]) => (
            <NavLink key={id} to={"/app/" + id} onClick={() => set(false)}>
              <Icon path={icon} />
              {label}
            </NavLink>
          ))}
          <Link className="mt-auto" to="/">
            ← Back to website
          </Link>
        </nav>
        <main>
          <div className="bar border-bottom">
            <span>Workspace / {name}</span>
            <small>PREVIEW</small>
          </div>
          <section className="empty">
            <Icon path={path} />
            <h1>{name}</h1>
            <p>{desc}</p>
            <p>
              This workspace is a preview. Product features are coming later.
            </p>
            <a href="/#products">View all products ↗</a>
          </section>
        </main>
      </div>
    </div>
  );
}
