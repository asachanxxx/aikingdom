import { Workspace } from "../../packages/layouts/Workspace";
const pages = [
  {
    label: "Workflows",
    path: "workflows",
    group: "Automation",
    icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  },
  {
    label: "Triggers",
    path: "triggers",
    group: "Automation",
    icon: "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  },
  {
    label: "Run history",
    path: "run-history",
    group: "Monitoring",
    icon: "M5 3h14v18H5zM8 12l3 3 5-6",
  },
];
const guide = {
  heading: "From trigger to completion",
  description: "Follow a replacement request through a workflow.",
  steps: [
    ["Workflows", "Define the steps for handling damaged orders."],
    ["Triggers", "Start when a customer submits a claim."],
    ["Run history", "Check which requests need approval."],
  ],
};
export default function App() {
  return (
    <Workspace
      id="workflow-automation"
      title="AI Workflow Automation"
      pages={pages}
      cards={pages.map((p) => p.path)}
      guide={guide}
    />
  );
}
