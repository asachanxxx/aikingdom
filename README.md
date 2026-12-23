# AI Kingdom

AI Kingdom brings together five reusable AI products, each with a React interface and a Python service. The marketing site and product interfaces will share React components and a Bootstrap theme.

## Phase 01

This repository contains the project structure only. There are no dependencies to install or applications to run yet.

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
