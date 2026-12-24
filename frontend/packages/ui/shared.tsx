import { siteUrl } from "../config/urls";
import { useEffect, useState } from "react";
export const products = [
  [
    "rag-studio",
    "RAG Studio",
    "Search your documents and trace answers back to their sources.",
    "M4 4h12v16H4z M8 9h5M8 13h3M20 7v10",
  ],
  [
    "business-assistant",
    "AI Business Assistant",
    "Ask questions about data in your business systems.",
    "M3 4h18v13H9l-6 4z M8 9h8M8 13h4",
  ],
  [
    "workflow-automation",
    "AI Workflow Automation",
    "Connect tasks into repeatable business processes.",
    "M3 3h7v7H3z M14 14h7v7h-7z M10 6h8v8",
  ],
  [
    "mcp-hub",
    "Enterprise MCP Integration Hub",
    "Connect AI models to external tools and services.",
    "M8 3v6m8-6v6M5 9h14v2a7 7 0 0 1-14 0zM12 18v4",
  ],
  [
    "quality-testing",
    "AI Quality Testing Platform",
    "Compare model responses and track regressions.",
    "M12 2l9 4v5q0 7-9 11-9-4-9-11V6z M8 12l3 3 5-6",
  ],
] as const;
export function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={path} />
    </svg>
  );
}
export function Brand() {
  return (
    <a className="brand" href={siteUrl("marketing")}>
      <svg aria-hidden="true" width="35" height="35" viewBox="0 0 36 36">
        <rect width="36" height="36" rx="10" fill="#146650" />
        <path
          fill="#cbffac"
          d="M6 10l7 6 5-9 5 9 7-6-4 14H10zM10 26h16v2H10z"
        />
      </svg>
      AI Kingdom
    </a>
  );
}
export function Theme() {
  const [dark, set] = useState(
    () => document.documentElement.dataset.bsTheme === "dark",
  );
  useEffect(() => {
    document.documentElement.dataset.bsTheme = dark ? "dark" : "light";
  }, [dark]);
  return (
    <button
      className="toggle"
      aria-label="Dark mode"
      aria-pressed={dark}
      onClick={() => set(!dark)}
    >
      <Icon
        path={
          dark
            ? "M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0"
            : "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"
        }
      />
    </button>
  );
}
