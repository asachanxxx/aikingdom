import { Workspace } from "../../packages/layouts/Workspace";
import { pages } from "./pages";
export default function App() {
  return (
    <Workspace
      id="rag"
      title="RAG Studio"
      pages={pages}
      cards={["knowledge-bases", "documents", "chat"]}
      guide={{
        heading: "From documents to answers",
        description: "Explore the steps behind a grounded answer.",
        steps: [
          ["Knowledge base", "Group related documents in one place."],
          ["Retrieval", "Find passages relevant to a question."],
          ["Answer", "Read the response alongside its sources."],
        ],
      }}
    />
  );
}
