# Build from frontend/ so shared packages and the workspace lockfile are available.
FROM node:24-bookworm-slim AS build
WORKDIR /workspace
RUN npm install -g pnpm@10.34.10
COPY . .
RUN pnpm install --frozen-lockfile

# Select the package after installation to reuse the dependency layer across apps.
ARG APP
RUN case "$APP" in marketing) dir=websites/marketing ;; *) dir="apps/$APP" ;; esac && \
    test -f "$dir/package.json" && pnpm --dir "$dir" run build && cp -r "$dir/dist" /output

# No source, Node, package manager or dev server in the runtime image.
FROM nginx:stable-alpine
COPY production/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /output/ /srv/app/
USER 101:101
EXPOSE 8080
# Skip startup scripts that try to edit configuration on a read-only filesystem.
ENTRYPOINT ["nginx", "-g", "daemon off;"]
