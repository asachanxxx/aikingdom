import sites from "./sites.json";
export function siteUrl(id: keyof typeof sites) {
  const override = import.meta.env[
    "VITE_" + id.replaceAll("-", "_").toUpperCase() + "_URL"
  ];
  if (override) return new URL("/", override).href;
  const site = sites[id];
  const { hostname, port, protocol } = window.location;
  if (["localhost", "127.0.0.1", "[::1]"].includes(hostname)) {
    const preview = Object.values(sites).some(
      (s) => s.preview === Number(port),
    );
    return (
      protocol +
      "//" +
      hostname +
      ":" +
      (preview ? site.preview : site.port) +
      "/"
    );
  }
  // Both Kubernetes environments use the same image. Keep cross-app links in the current environment.
  const prefix = hostname.startsWith("staging.") ? "staging." : "";
  return "https://" + prefix + site.domain + "/";
}
