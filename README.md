# Lighthouse TIMP Risk Model Refinement Prototype

This GitHub Pages site mirrors the canonical prototype from
[`JANA-Technology/Lighthouse-TIMP-Product`](https://github.com/JANA-Technology/Lighthouse-TIMP-Product/blob/main/prototypes/risk-model-refinement/lighthouse-operations-refinement-views-timp.html).

The canonical repository is internal. GitHub's default `GITHUB_TOKEN` is scoped
to the repository where a workflow runs, so this Pages repository cannot read
the canonical source in a secretless cross-repository workflow. Synchronization
must therefore run from an authenticated context with access to both repositories.

## Publishing

Export the committed `prototypes/risk-model-refinement/` tree from Product
`main`, never a local working copy. Map
`lighthouse-operations-refinement-views-timp.html` to `index.html`, copy its
sibling runtime JavaScript files, and preserve the `user-guide/` and
`release-notes/` directory layouts. Do not publish source tests or planning
documents. Keep the standalone HTML wrapper and `.nojekyll`.
The Product repository also contains internal release notes and screenshots;
never copy those to this public site. The public preview serves client notes
for every role and explicitly says internal notes are unavailable when JANA
Admin is selected. This role selector is presentation only, not access control.
The previously published internal archive is removed from the current Pages
tree, but this sync does not rewrite Git history; its historical public commits
remain accessible.

GitHub Pages uses the repository's existing **Deploy from a branch** setting:
`main`, `/` (root). Merging the sync into `main` triggers the native
`pages-build-deployment` workflow; no additional workflow or automation is
required. Verify the deployment and live HTML and assets after publication.

Last synchronized source:
`JANA-Technology/Lighthouse-TIMP-Product@9646f300fedb5c302a6d9d706d26654f44da87c0`
(Product PR #60).
