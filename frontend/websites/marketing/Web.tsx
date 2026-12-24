import { useEffect } from "react";
import { siteUrl } from "../../packages/config/urls";
import { Brand, Theme, products, Icon } from "../../packages/ui/shared";
import Network from "./Network";
import "./web.css";
import ProductArt from "./ProductArt";
const arrow = <Icon path="M4 12h16m-7-7 7 7-7 7" />;
export default function Web() {
  useEffect(() => {
    if (location.hash === "#products" || location.hash === "#about")
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="site" id="top">
      <header className="border-bottom">
        <nav className="bar">
          <Brand />
          <a className="ms-auto d-none d-md-block" href="#products">
            Products
          </a>
          <a className="d-none d-md-block" href="#about">
            About
          </a>
          <Theme />
          <a className="action" href={siteUrl("rag-studio")}>
            Open app <Icon path="M5 19 19 5M6 5h13v13" />
          </a>
        </nav>
      </header>
      <main>
        <section className="intro">
          <div className="leadCopy">
            <small>Applied AI engineering</small>
            <h1>
              AI that works
              <br />
              with <em>your business.</em>
            </h1>
            <p>
              Built to connect your knowledge, systems and workflows. Start with
              a question your team asks every day.
            </p>
            <a className="action" href="#products">
              Explore products {arrow}
            </a>
          </div>
          <figure>
            <Network />
            <figcaption>Fig. 01 &nbsp; / &nbsp; Connected systems</figcaption>
          </figure>
        </section>
        <section id="products" className="border-top">
          <small>Products / 01–05</small>
          <h2>What would you like to do?</h2>
          <div className="showcase">
            {products.map(([id, name, description]) => (
              <a className="useCase" key={id} href={siteUrl(id)}>
                <ProductArt id={id} />
                <h3>{name}</h3>
                <p>{description}</p>
                <span>Explore {arrow}</span>
              </a>
            ))}
          </div>
        </section>
        <section id="about">
          <small>About AI Kingdom</small>
          <h2>Why I’m building this</h2>
          <p>
            I’m learning how to build AI systems by working through everyday
            business problems. I’m starting with RAG Studio because when I ask a
            question about a document, I want to see exactly where the answer
            came from.
          </p>
          <a className="action" href={siteUrl("rag-studio")}>
            Preview RAG Studio {arrow}
          </a>
        </section>
      </main>
      <footer className="bar">
        <Brand />
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
