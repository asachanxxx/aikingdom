import { Icon, products } from "./shared";
import { siteUrl } from "../config/urls";
import "./explorer.css";

export function Explorer({ current }: { current: string }) {
  return (
    <>
      <button
        className="appGrid"
        popoverTarget="app-list"
        aria-label="Application explorer"
        title="Application explorer"
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="currentColor"
          aria-hidden="true"
        >
          {Array.from({ length: 9 }, (_, i) => (
            <circle
              key={i}
              cx={5 + 7 * (i % 3)}
              cy={5 + 7 * Math.floor(i / 3)}
              r="1.85"
            />
          ))}
        </svg>
      </button>
      <nav id="app-list" popover="auto" aria-label="AI Kingdom apps">
        <strong>AI Kingdom</strong>
        {products.map(([id, name, , path]) => (
          <a
            key={id}
            href={siteUrl(id)}
            aria-current={current === name ? "true" : undefined}
          >
            <Icon path={path} />
            {name}
          </a>
        ))}
        <a href={siteUrl("marketing")}>
          Visit AI Kingdom <Icon path="M5 19 19 5M6 5h13v13" />
        </a>
      </nav>
    </>
  );
}
