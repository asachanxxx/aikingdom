import { HashRouter, Routes, Route } from "react-router";
import { Workspace, Preview } from "../../packages/layouts/Workspace";
const pages = [
  { label: "Knowledge bases", path: "knowledge-bases" },
  { label: "Documents", path: "documents" },
  { label: "Chat", path: "chat" },
];
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Workspace title="RAG Studio" pages={pages} />}>
          <Route index element={<Preview title="RAG Studio" />} />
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
