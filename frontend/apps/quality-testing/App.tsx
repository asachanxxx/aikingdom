import { HashRouter, Routes, Route } from "react-router";
import { Workspace, Preview } from "../../packages/layouts/Workspace";
const pages = [
  { label: "Test suites", path: "test-suites" },
  { label: "Evaluations", path: "evaluations" },
  { label: "Comparisons", path: "comparisons" },
];
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          element={
            <Workspace title="AI Quality Testing Platform" pages={pages} />
          }
        >
          <Route
            index
            element={<Preview title="AI Quality Testing Platform" />}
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
