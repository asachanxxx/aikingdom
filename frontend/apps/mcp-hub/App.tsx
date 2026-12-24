import { Workspace } from "../../packages/layouts/Workspace";
const pages = [
  {
    label: "Servers",
    path: "servers",
    group: "Integration",
    icon: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  },
  {
    label: "Tools",
    path: "tools",
    group: "Integration",
    icon: "M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z",
  },
  {
    label: "Connections",
    path: "connections",
    group: "Monitoring",
    icon: "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  },
];
const guide = {
  heading: "From assistant to inventory",
  description: "Explore how an assistant checks stock through MCP.",
  steps: [
    ["Servers", "Register the inventory server."],
    ["Tools", "Choose the stock lookup tool."],
    ["Connections", "Verify the assistant can reach the server."],
  ],
};
export default function App() {
  return (
    <Workspace
      id="mcp-hub"
      title="Enterprise MCP Integration Hub"
      pages={pages}
      cards={pages.map((p) => p.path)}
      guide={guide}
    />
  );
}
