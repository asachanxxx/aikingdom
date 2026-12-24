#!/usr/bin/env bash
# Run from the repository root. No registry writes unless explicitly publishing.
set -euo pipefail
apps=(marketing rag-studio business-assistant workflow-automation mcp-hub quality-testing)
if [[ ${1:-} == publish ]]; then : > release-images.txt; fi
for app in "${apps[@]}"; do
  repo="ghcr.io/asachanxxx/aikingdom-$app"
  image="$repo:${GITHUB_SHA:-local}"
  docker build -t "$image" -f frontend/production/Dockerfile --build-arg APP="$app" frontend
  # Exercise the same restrictions as the Kubernetes runtime.
  cid=$(docker run --rm -d --read-only --tmpfs /tmp --cap-drop ALL --security-opt no-new-privileges "$image")
  trap 'docker stop "$cid" >/dev/null' EXIT
  docker exec "$cid" wget -q -T 5 -O /dev/null http://127.0.0.1:8080/index.html
  docker stop "$cid" >/dev/null
  trap - EXIT
  if [[ ${1:-} == publish ]]; then
    docker push "$image"
    docker image inspect --format '{{index .RepoDigests 0}}' "$image" >> release-images.txt
  fi
done
