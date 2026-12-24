# AI Kingdom

AI Kingdom brings together five reusable AI products, each with a React interface and a Python service. The marketing site and product interfaces will share React components and a Bootstrap theme.

## Frontend

The website and five product shells are separate Vite applications in one pnpm workspace. The product screens are previews. No backend is required.

From the repository root, use Node 24 and run

    cd frontend
    npx --yes pnpm@10.34.10 install --frozen-lockfile
    npm run dev

Open localhost on port 5173 for marketing, 5174 for RAG Studio, 5175 for Business Assistant, 5176 for Workflow Automation, 5177 for MCP Hub or 5178 for Quality Testing.

Run npm run build from frontend to build all six. To work on just one, change into its folder after installing workspace dependencies and run npm run dev or npm run build there. Deploy that folder's dist directory at the root of its own host. Product pages use hash routing for static hosting.

Deployment links default to the domains in frontend/packages/config/sites.json. Set VITE_MARKETING_URL in a product or VITE_RAG_STUDIO_URL, VITE_BUSINESS_ASSISTANT_URL, VITE_WORKFLOW_AUTOMATION_URL, VITE_MCP_HUB_URL and VITE_QUALITY_TESTING_URL in marketing before building to override those destinations. Use absolute origins.

After building all six, run npm test from frontend with Playwright Chromium installed, or set BROWSER_CHANNEL to msedge to use installed Edge. Tests use ports 4181 through 4186.

| Product | Frontend | Backend |
| --- | --- | --- |
| RAG Studio | frontend/apps/rag-studio | backend/services/rag-studio |
| AI Business Assistant | frontend/apps/business-assistant | backend/services/business-assistant |
| AI Workflow Automation | frontend/apps/workflow-automation | backend/services/workflow-automation |
| Enterprise MCP Integration Hub | frontend/apps/mcp-hub | backend/services/mcp-hub |
| AI Quality Testing Platform | frontend/apps/quality-testing | backend/services/quality-testing |

The marketing site lives in `frontend/websites/marketing`. Shared frontend and Python libraries belong in `frontend/packages` and `backend/packages` respectively.

Deployment configuration belongs in `infrastructure`, automation in `scripts` and `.github/workflows`, and technical documentation in `docs`.

Open the [architecture and development plan](AI-Kingdom-Plan.html) locally in a browser. The existing repository root serves as the proposed `aiking` directory.
