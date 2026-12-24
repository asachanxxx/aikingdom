# Frontend deployment

## 1. Keep development separate

Use compose.yaml for local Vite development. The server runs six static Nginx images on Kubernetes. It needs no source checkout, Node installation or Compose project. No backend, database, authentication or tenant data is deployed. The two namespaces separate release environments, not tenants.

Build and test a production image locally from the repository root.

    docker build -f frontend/production/Dockerfile --build-arg APP=rag-studio -t rag-check frontend
    docker run --rm --read-only --tmpfs /tmp --cap-drop ALL -p 127.0.0.1:8080:8080 rag-check

Open http://127.0.0.1:8080 to check the shell. Local cross-app links use the usual development ports. Stop the check with Ctrl+C.

## 2. Prepare the server once

- Confirm Linux amd64, available CPU, RAM, disk, existing workloads and port ownership before installing K3s. The workflow currently builds amd64 images. One server is a single point of failure.
- Use an existing cluster or install K3s with Traefik. Verify the traefik ingress class and websecure entry point. Allow public web traffic on 80 and 443. Keep the Kubernetes API private. Configure HTTP redirection at the ingress controller and verify ACME HTTP challenges still work.
- Create namespaces aikingdom-staging and aikingdom-production. Use separate namespace-scoped deployment credentials with access to manage Deployments, Services and Ingresses and observe rollout status. Do not use the K3s admin kubeconfig in Actions.
- In both namespaces provision a ghcr-pull registry Secret for ghcr.io with read-only package access. Keep credentials outside Git. Verify the repository owner and package paths in infrastructure scripts and base manifests.
- Check every hostname in the overlay ingress files against frontend/packages/config/sites.json. Point all twelve DNS names at the ingress address. Staging prefixes each hostname with staging. and uses the same images as production. These are public previews unless you restrict access at the edge.
- Install cert-manager and verify a ready ClusterIssuer named letsencrypt. If needed, customize issuer.example.yaml before applying it as an administrator. The application workflow never changes cluster-wide resources.

## 3. Enable delivery deliberately

PR checks build all apps, run browser tests, render both overlays and smoke-test the Nginx images. Merging to main publishes all six images to GHCR using the repository token. A release-images artifact records the exact six digests.

Create staging and production GitHub environments restricted to main. Require production reviewers and store a separate raw KUBE_CONFIG secret in each. The runner must have a trusted network path to the API. Configure private networking or change deploy.yml to an isolated deployment runner with kubectl before enabling. Never use that runner for untrusted PR builds.

Only set repository variable ENABLE_K8S_DEPLOY to true after verifying these controls. The next main push will deploy staging first. Check DNS, TLS, all five product links and mobile navigation before approving production. Deployment readiness checks alone do not verify certificates or public routing.

## 4. Inspect and roll back

On Linux, download release-images.txt from the chosen successful run to the matching repository checkout. Use a kubeconfig for the target namespace. Review the rendered configuration first.

    bash infrastructure/rollout.sh staging --render
    kubectl -n aikingdom-staging get deployments,services,ingress,certificates

For rollback, use the previous known-good artifact and corresponding checkout. Confirm the cluster context and approval, then run the following for the affected environment.

    bash infrastructure/rollout.sh production

The script checks image references and performs a server-side dry run before applying. Each Deployment rolls out independently. A failed release may leave mixed versions. Reapply the full known-good release and verify all hosts. Never apply the placeholder overlays directly. Keep archived release digests and their registry images for the required rollback period.
