# Production deployment

Run from the repo root on `main`, with the production Kubernetes context and `.env`
([example](.env.example)). Keep the existing Compose project name and AWS S3 index
settings. Library setup jobs use the existing `perturbseqr-env` secret.

For a registry-only switch, verify fresh Pods can pull the existing tags from
`ghcr.io/maayanlab` in the production namespace, then go straight to step 3.

## Update services

1. Build the app and enrichment images with the tag pinned in `docker-compose.yaml`:

   ```bash
   TAG='<image-tag>'
   gh workflow run build-app.yml --ref main -f tag="$TAG" -f environment=prod
   gh workflow run build-enrich.yml --ref main -f tag="$TAG"
   ```

2. **First catalog upgrade only:** Back up PostgreSQL,
   then follow steps 1–2 under [Publish a library](#publish-a-library) with `SLUG=''`
   to apply migrations and register existing libraries. Use an ingest image that
   includes all required migrations. Wait for the job to succeed before deploying.

3. Once the service builds pass, check the diff, then deploy:

   ```bash
   kube-compose -f docker-compose.yaml diff
   kube-compose -f docker-compose.yaml up
   ```

4. Wait for the rollout and run an enrichment search against an existing library.

## Publish a library

The [library's S3 files and manifest](libraries/README.md) must be ready, and the
catalog must already be initialized.

1. Build the ingest image from `main` with the bundled manifest, or use an image
   that has already been published:

   ```bash
   TAG='<image-tag>'
   SLUG='<library-slug>'
   gh workflow run build-ingest.yml --ref main -f tag="$TAG"
   ```

2. Once the image is available, use the shared setup job template with the library's slug:

   ```bash
   LIBRARY_SETUP_IMAGE="ghcr.io/maayanlab/perturbseqr-ingest:$TAG" LIBRARY_RELEASE="$SLUG" \
     envsubst '${LIBRARY_SETUP_IMAGE} ${LIBRARY_RELEASE}' < k8s/library-setup-job.yaml |
     kubectl -n perturbseqr create -f -
   ```

3. Follow the job logs. Once it succeeds, verify the library in the [production app](https://perturbseqr.maayanlab.cloud/):

   ```bash
   kubectl -n perturbseqr logs -f 'job/<job-name>'
   ```
