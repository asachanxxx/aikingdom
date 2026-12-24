import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css";
import "./packages/theme/base.css";
import Web from "./websites/marketing/Web";
import App from "./packages/layouts/App";
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Web />} />
      <Route path="/app/:slug?" element={<App />} />
      <Route
        path="*"
        element={
          <main className="container py-5">
            <h1>Page not found</h1>
            <a href="/">Return home</a>
          </main>
        }
      />
    </Routes>
  </BrowserRouter>,
);
