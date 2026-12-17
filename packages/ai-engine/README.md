# AI engine package boundary

Cross-domain AI contracts and deterministic utilities:

- `src/providers/index.ts` defines provider configuration and generation contracts.
- `src/retrieval/index.ts` defines retrieval documents, queries, results, and validation.
- `src/plain-language/index.ts` defines source-preserving translations and explanations, exact-source citations, mandatory safety
  evaluation before display, authorization and audit hooks, persistence contracts, and high-impact human-review status.
- `src/translation/index.ts` defines translation contracts and request validation.
- `src/matching/index.ts` provides exact-match candidate ranking.
- `src/evaluation/index.ts` provides criterion evaluation and result summaries.
- `src/index.ts` exports every public boundary.

The package does not contain provider credentials, network calls, fabricated model responses, or live integration success states. Applications supply concrete providers, safety evaluators, authorization, persistence, and audit adapters behind the interfaces. Explanations without exact source citations or a passing safety evaluation are withheld.

## Validation

```sh
npm.cmd --workspace @bidhaalink/ai-engine test
npm.cmd lint
npm.cmd typecheck
npm.cmd test
npm.cmd build
```
