# Development only. One workspace image serves six independent Vite processes.
FROM node:24-bookworm-slim
WORKDIR /workspace

# Match packageManager in package.json. Run installs and Vite as the node user.
RUN npm install -g pnpm@10.34.10 && chown node:node /workspace
USER node

# Cache Linux dependencies separately so editing React files skips installation.
COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --chown=node:node websites/marketing/package.json websites/marketing/
COPY --chown=node:node apps/rag-studio/package.json apps/rag-studio/
COPY --chown=node:node apps/business-assistant/package.json apps/business-assistant/
COPY --chown=node:node apps/workflow-automation/package.json apps/workflow-automation/
COPY --chown=node:node apps/mcp-hub/package.json apps/mcp-hub/
COPY --chown=node:node apps/quality-testing/package.json apps/quality-testing/
RUN pnpm install --frozen-lockfile

# Compose selects one package per container and supplies its development command.
COPY --chown=node:node . .
