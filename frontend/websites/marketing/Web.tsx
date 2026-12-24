import { useEffect } from "react";
import { Link } from "react-router";
import { Brand, Theme, products, Icon } from "../../packages/ui/shared";
import Network from "./Network";
import "./web.css";
const examples = [
  [
    "What’s our return policy for opened items?",
    "Find the exact paragraph in the returns handbook and check it alongside the answer.",
  ],
  [
    "Which orders are still waiting for payment?",
    "Ask about overdue invoices in plain language and see the orders that need a follow-up.",
  ],
  [
    "A customer reports a broken delivery. What happens next?",
    "Read the message, find the order and draft a replacement request for review.",
  ],
  [
    "Can our assistant check stock before promising a delivery?",
    "Connect the assistant to an inventory tool so it can check availability.",
  ],
  [
    "Did the new model miss anything?",
    "Run the same customer questions through both versions and compare the answers.",
  ],
];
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
          <Link className="action" to="/app">
            Open app <Icon path="M5 19 19 5M6 5h13v13" />
          </Link>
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
          {products.map(([id, name, , path], i) => (
            <Link className="useCase" key={id} to={"/app/" + id}>
              <span>
                <Icon path={path} />
                {name}
              </span>
              <div>
                <h3>{examples[i][0]}</h3>
                <p>{examples[i][1]}</p>
              </div>
              {arrow}
            </Link>
          ))}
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
          <Link className="action" to="/app/rag-studio">
            Preview RAG Studio {arrow}
          </Link>
        </section>
      </main>
      <footer className="bar">
        <Brand />
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
