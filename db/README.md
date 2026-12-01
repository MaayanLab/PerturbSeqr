# PostgreSQL schema and ingestion

This directory contains the [PostgreSQL 17 image](Dockerfile),
[initialization script](docker-entrypoint-initdb.d/search-paths.sh), and
[dbmate migrations](migrations/). The containerized `ingest` and `library-setup`
jobs apply migrations; building the database image does not apply them. See the
[library setup guide](../libraries/README.md) for the manifest-driven release
workflow.

## Ingest and ETL code

The Python ingest code lives in [`ingest/perturbseqr_ingest/`](../ingest/perturbseqr_ingest/):

- `ingest.py`: Legacy bulk load of local or object-store GMTs.
- `ingest_fda_counts.py`: Populate FDA approval annotations and signature counts.
- `ingest_gene_info.py`: Fetch gene descriptions from NCBI.
- `update_background.py`: Create a background and trigger indexing for legacy ingest.
- `db_utils.py`, `gmt_parser.py`, `perturbation_parser.py`: Database and GMT/term parsing helpers.
- `library_setup.py`, `library_manager.py`: Manifest-driven catalog backfill, staging, index verification, publication, and generation rollback.

Local GMTs default to the gitignored repo-level `data/drug_perturbation/` and
`data/gene_perturbation/` directories (`INGEST_DATA_DIR` can override `data/`).
ETL writes normalized metadata to `data/metadata/`. The static fallback lookup
[`public/metadata/drug_lookup.json`](../public/metadata/drug_lookup.json) is
generated from `data/metadata/perturbseqr-drug_metadata.parquet` by
[`etl/perturbseqr_etl/build_lookup.py`](../etl/perturbseqr_etl/build_lookup.py).
The builder uses CIDs and names already resolved by the metadata pipeline and
attributes its MoA annotations to the Drug Repurposing Hub; it does not call
PubChem itself. Manifest releases can also supply per-revision compound annotations.

## Migrations

Applied in version order from [`db/migrations/`](migrations/):

| Migration | Purpose |
|---|---|
| `20260116000000_init.sql` | Base schema and roles |
| `20260125000001_add_perturbation_column.sql` | Parsed perturbation on `gene_set` |
| `20260126000001_add_cid_column.sql` | PubChem CID for compound normalization |
| `20260126000002_fix_moas_passthrough.sql` | MoA consensus passthrough |
| `20260507000000_per_library_sig_count.sql` | Scope annotation signature counts to each library |
| `20260730000000_add_library_count.sql` | Add supporting-library fields to enrichment results and total counts to annotation data |
| `20260915000000_signature_identity.sql` | Resolve enrichment signatures by stable IDs instead of hashes |
| `20261109000000_file_download_count.sql` | Track file downloads by object key |
| `20261123000000_library_catalog.sql` | Library revisions, artifacts, generations, and publication/rollback |
| `20261124000000_drop_stale_enrich_overloads.sql` | Remove obsolete overloads that hide enrichment fields from PostGraphile and restore access to the current signatures |
