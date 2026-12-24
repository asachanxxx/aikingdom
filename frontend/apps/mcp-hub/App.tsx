import { HashRouter, Routes, Route } from "react-router";
import { Workspace, Preview } from "../../packages/layouts/Workspace";
const pages = [
  { label: "Servers", path: "servers" },
  { label: "Tools", path: "tools" },
  { label: "Connections", path: "connections" },
];
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          element={
            <Workspace title="Enterprise MCP Integration Hub" pages={pages} />
          }
        >
          <Route
            index
            element={<Preview title="Enterprise MCP Integration Hub" />}
          />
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
