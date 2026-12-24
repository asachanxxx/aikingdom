import { HashRouter, Routes, Route } from "react-router";
import { Workspace, Preview } from "../../packages/layouts/Workspace";
const pages = [
  { label: "Workflows", path: "workflows" },
  { label: "Triggers", path: "triggers" },
  { label: "Run history", path: "run-history" },
];
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          element={<Workspace title="AI Workflow Automation" pages={pages} />}
        >
          <Route index element={<Preview title="AI Workflow Automation" />} />
          {pages.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={<Preview title={page.label} />}
            />
          ))}
          <Route path="*" element={<h1>Page not found</h1>} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
