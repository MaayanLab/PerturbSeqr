# Perturb-Seqr MCP

MCP tools wrapping the core Perturb-Seqr GraphQL API.

For instructions on using Perturb-Seqr's MCP server with AI applications, see the [User Manual](https://perturbseqr.maayanlab.cloud/help#mcp).

## Quick Start

```bash
npm ci
npm run build
PERTURBSEQR_API_URL=http://localhost:3000/graphql npm start
```

Connect to client at `http://localhost:5000/mcp`.

The `create_enrichment_link` tool accepts the same `genes` or `genesUp` and `genesDown` and optional `libraryNames` as the search. It saves the inputs and returns a shareable Bar Graphs URL. Set `PUBLIC_URL` to the public web origin when the API uses another hostname.

## Project Structure

```text
mcp/
├── src/
│   ├── tools/
│   │   ├── SingleGeneSetSearchTool.ts
│   │   ├── PairedGeneSetSearchTool.ts
│   │   ├── TermSearchTool.ts
│   │   ├── GetGeneSetGenesTool.ts
│   │   ├── GetOverlapTool.ts
│   │   ├── CreateEnrichmentLinkTool.ts
│   │   ├── ListDatasetsTool.ts
│   │   └── index.ts
│   ├── api.ts             # Shared GraphQL requests
│   ├── fields.ts
│   ├── schemas.ts
│   └── index.ts
├── Dockerfile
├── package.json
└── tsconfig.json
```
