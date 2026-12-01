# Dev deployment

Run from the repo root with the dev `.env` ([example](.env.dev.example)) and
the existing Compose project name in namespace `johnkgardner`. Dev has its own
PostgreSQL database and stores enrichment indexes in MinIO (`data/enrich/`).
Manifest-driven `library-setup` reads public library files from AWS S3; the
legacy dev `ingest` service in Compose is configured to read GMTs from MinIO.
Library setup jobs use the existing `perturbseqr-env` secret in `johnkgardner`.

For a registry-only switch, verify fresh Pods can pull the existing tags from
`ghcr.io/maayanlab` in the dev namespace, then go straight to step 3 below.

```bash
eval "$(sshkube init -s ssh.k8s.maayanlab.cloud)"
kubectl config current-context
```

Confirm the context targets dev before applying changes.

## Update services

1. Build the app and enrichment images from the branch being tested, using the
   tags pinned in `docker-compose.dev.yaml`. The app workflow adds `-dev`:

   ```bash
   REF='<branch>'
   APP_TAG='<app-tag-without-dev-suffix>'
   ENRICH_TAG='<enrich-tag>'
   gh workflow run build-app.yml --ref "$REF" -f tag="$APP_TAG" -f environment=dev
   gh workflow run build-enrich.yml --ref "$REF" -f tag="$ENRICH_TAG"
   ```

2. **First catalog upgrade only:** Back up PostgreSQL, then follow steps 1–2 under
   [Publish a library](#publish-a-library) with `SLUG=''` to apply migrations and
   register existing libraries. Wait for the job to succeed before deploying.

3. Once the service builds pass, check the diff, then deploy:

   ```bash
   kube-compose -f docker-compose.dev.yaml diff
   kube-compose -f docker-compose.dev.yaml up
   ```

4. Wait for the rollout and run an enrichment search against an existing library.

## Publish a library

The [library's S3 files and manifest](libraries/README.md) must be ready, and the
dev catalog must already be initialized.

1. Build the ingest image from the branch containing the manifest:

   ```bash
   REF='<branch>'
   TAG='<ingest-image-tag>'
   SLUG='<library-slug>'
   gh workflow run build-ingest.yml --ref "$REF" -f tag="$TAG"
   ```

2. Once the build passes, run the setup job:

   ```bash
   LIBRARY_SETUP_IMAGE="ghcr.io/maayanlab/perturbseqr-ingest:$TAG" LIBRARY_RELEASE="$SLUG" \
     envsubst '${LIBRARY_SETUP_IMAGE} ${LIBRARY_RELEASE}' < k8s/library-setup-job.yaml |
     kubectl -n johnkgardner create -f -
   ```

3. Follow the job logs. Once it succeeds, verify the library in the [dev app](https://perturbseqr.k8s.maayanlab.cloud/):

   ```bash
   kubectl -n johnkgardner logs -f 'job/<job-name>'
   ```
