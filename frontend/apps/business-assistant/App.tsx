import { HashRouter, Routes, Route } from "react-router";
import { Workspace, Preview } from "../../packages/layouts/Workspace";
const pages = [
  { label: "Conversations", path: "conversations" },
  { label: "Data sources", path: "data-sources" },
  { label: "Reports", path: "reports" },
];
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          element={<Workspace title="AI Business Assistant" pages={pages} />}
        >
          <Route index element={<Preview title="AI Business Assistant" />} />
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
