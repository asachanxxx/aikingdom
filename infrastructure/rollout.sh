#!/usr/bin/env bash
# Render locally first. Only apply after all six digest references are present.
set -euo pipefail
case "${1:-}" in staging|production) target=$1 ;; *) exit 2 ;; esac
namespace="aikingdom-$target"
manifest=$(mktemp)
trap 'rm -f "$manifest"' EXIT
kubectl kustomize "infrastructure/kubernetes/overlays/$target" > "$manifest"
apps=(marketing rag-studio business-assistant workflow-automation mcp-hub quality-testing)
for app in "${apps[@]}"; do
  repo="ghcr.io/asachanxxx/aikingdom-$app"
  image=$(grep -F "$repo@" release-images.txt)
  [[ "$image" =~ ^ghcr\.io/asachanxxx/aikingdom-$app@sha256:[0-9a-f]{64}$ ]]
  grep -Fq "$repo:unreleased" "$manifest"
  sed -i "s|$repo:unreleased|$image|g" "$manifest"
done
if grep -q ':unreleased' "$manifest"; then exit 1; fi
if [[ ${2:-} == --render ]]; then cat "$manifest"; exit 0; fi
# Use a namespace-limited credential and validate against the server before writes.
kubectl -n "$namespace" apply --dry-run=server -f "$manifest"
kubectl -n "$namespace" apply -f "$manifest"
for app in "${apps[@]}"; do
  kubectl -n "$namespace" rollout status "deployment/$app" --timeout=180s
done
