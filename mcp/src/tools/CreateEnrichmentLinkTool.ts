import { z } from 'zod'
import { graphql } from '../api.js'
import { genes, libraryNames } from '../schemas.js'

const inputSchema = z
  .object({
    genes: genes
      .optional()
      .describe(
        'One unsigned query list. For paired searches use genesUp and genesDown instead.',
      ),
    genesUp: genes.optional(),
    genesDown: genes.optional(),
    libraryNames,
  })
  .strict()

const single = `mutation($genes:[String]!) {
  input:addUserGeneSet(input:{genes:$genes,description:"User Gene Set"}) { userGeneSet { id } }
}`
const pair = `mutation($genesUp:[String]!, $genesDown:[String]!) {
  up:addUserGeneSet(input:{genes:$genesUp,description:"User Up Gene Set"}) { userGeneSet { id } }
  down:addUserGeneSet(input:{genes:$genesDown,description:"User Down Gene Set"}) { userGeneSet { id } }
}`
const saved = z.object({ userGeneSet: z.object({ id: z.uuid() }) })

export default [
  'create_enrichment_link',
  {
    title: 'Create an enrichment bar chart link',
    description:
      'Save the submitted gene set(s) and return a shareable Perturb-Seqr Bar Graphs URL. Anyone with the link can inspect the submitted genes. A paired chart shows both mimickers and reversers. Open the URL in the in-app browser when available.',
    inputSchema,
    annotations: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
    },
  },
  async ({
    genes,
    genesUp,
    genesDown,
    libraryNames,
  }: z.infer<typeof inputSchema>) => {
    const isSingle = !!genes && !genesUp && !genesDown
    const isPaired = !genes && !!genesUp && !!genesDown
    if (!isSingle && !isPaired)
      throw new Error('Supply genes alone or both genesUp and genesDown.')
    const base = process.env.PUBLIC_URL || 'https://perturbseqr.maayanlab.cloud'
    const url = new URL(isSingle ? '/enrich' : '/enrichpair', base)
    const result = isSingle
      ? await graphql(single, { genes })
      : await graphql(pair, { genesUp, genesDown })
    for (const key of isSingle ? ['input'] : ['up', 'down']) {
      url.searchParams.append(
        'dataset',
        saved.parse(result.structuredContent?.[key]).userGeneSet.id,
      )
    }
    url.searchParams.set('view', 'chart')
    if (libraryNames) url.searchParams.set('libraries', libraryNames.join(','))
    return {
      content: [{ type: 'text', text: url.href }],
      structuredContent: { url: url.href },
    }
  },
] as const
