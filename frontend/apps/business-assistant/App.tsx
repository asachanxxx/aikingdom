import { Workspace } from "../../packages/layouts/Workspace";
const pages = [
  {
    label: "Conversations",
    path: "conversations",
    group: "Workspace",
    icon: "M3 4h18v13H9l-6 4z M8 9h8M8 13h4",
  },
  {
    label: "Data sources",
    path: "data-sources",
    group: "Business data",
    icon: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  },
  {
    label: "Reports",
    path: "reports",
    group: "Business data",
    icon: "M3 3v18h18M8 16v-5m5 5V5m5 11V8",
  },
];
const guide = {
  heading: "From questions to insights",
  description: "See how a question about overdue invoices becomes a report.",
  steps: [
    ["Conversations", "Ask which invoices are overdue."],
    ["Data sources", "Check payments against invoice due dates."],
    ["Reports", "Review outstanding balances by customer."],
  ],
};
export default function App() {
  return (
    <Workspace
      id="business-assistant"
      title="AI Business Assistant"
      pages={pages}
      cards={pages.map((p) => p.path)}
      guide={guide}
    />
  );
}
