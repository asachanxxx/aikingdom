import { Workspace } from "../../packages/layouts/Workspace";
const pages = [
  {
    label: "Test suites",
    path: "test-suites",
    group: "Testing",
    icon: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6",
  },
  {
    label: "Evaluations",
    path: "evaluations",
    group: "Testing",
    icon: "M5 3h14v18H5zM8 12l3 3 5-6",
  },
  {
    label: "Comparisons",
    path: "comparisons",
    group: "Analysis",
    icon: "M3 3v18h18M8 16v-5m5 5V5m5 11V8",
  },
];
const guide = {
  heading: "From test cases to comparisons",
  description: "Explore how to check a model update before release.",
  steps: [
    ["Test suites", "Collect representative customer questions."],
    ["Evaluations", "Score each response against the expected answer."],
    ["Comparisons", "Compare model versions and investigate regressions."],
  ],
};
export default function App() {
  return (
    <Workspace
      id="quality-testing"
      title="AI Quality Testing Platform"
      pages={pages}
      cards={pages.map((p) => p.path)}
      guide={guide}
    />
  );
}
