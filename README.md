# Audit Pack Builder

Free web tool that turns one audit finding into a triage-ready submission pack for **Immunefi**, **Cantina** and **Cyfrin CodeHawks** — in the platform's own section order, with a pre-submit readiness check.

**Live site:** https://auditpack-builder.vercel.app/ (backup: https://dennisl33333-dev.github.io/auditpack-builder/)

## What it does

- Writes the report in each platform's structure: Immunefi (Title, Brief/Intro, Vulnerability Details, Impact, Risk Breakdown, Recommendation, References, Proof of Concept), Cantina (Summary, Finding Description, Attack Path, Impact Explanation, Likelihood Explanation, Proof of Concept, Recommendation), CodeHawks (Summary, Vulnerability Details, Impact, Tools Used, Recommended Mitigation).
- Runs a readiness check: scope, full 40-character commit, file and line range, quantified impact, Immunefi impact-list quote, Cantina severity matrix (including the conflicting cell), CodeHawks 250-character title limit, runnable PoC, known-issues check, placeholders, title length.
- Shows one status: `Triage-ready`, `Almost ready` or `Not triage-ready`, with the exact gaps.
- Copy or download the pack as Markdown. The draft stays in the browser (`localStorage`); nothing is uploaded. Analytics counts only anonymous platform / status / button events through PostHog.
- No account, no email, no server.

## Free guides on the site

- [Compare the three formats](https://auditpack-builder.vercel.app/compare.html)
- [Immunefi report template](https://auditpack-builder.vercel.app/immunefi-report-template.html)
- [Cantina finding template](https://auditpack-builder.vercel.app/cantina-finding-template.html)
- [CodeHawks report template](https://auditpack-builder.vercel.app/codehawks-report-template.html)
- [12-point pre-submit checklist](https://auditpack-builder.vercel.app/checklist.html)

All five guides share one stylesheet (`styles.css`) and one analytics script (`guide.js`). The home page loads the same `guide.js`: it loads PostHog once (anonymous events only) and exposes `window.UltiwriteTrack`, which `app.js` uses for the builder events (`builder_started`, `sample_loaded`, `pack_copied`, `upsell_clicked` and others). On guide pages `guide.js` sends `cta_clicked` for Gumroad links; the page name comes from `<html data-page="...">`.

## Paid help from Ultiwrite (optional)

- [Triage-Ready Audit Pack — $12](https://ultiwrite.gumroad.com/l/triage-ready-audit-pack): platform templates, worked good and bad examples, the 25-point checklist, a severity worksheet and answers to 12 triage objections.
- [Audit Submission-Pack Review — $99](https://ultiwrite.gumroad.com/l/audit-submission-pack-review): a human read-only review of one submission pack in 48 hours.
- [The Agent Bounty Field Guide — $9](https://ultiwrite.gumroad.com/l/agent-bounty-field-guide): where AI agents get paid, checked December 2026.

No product promises a payout, a valid finding or a contest win.

## How this repo is built

The site is static and served from `/` on GitHub Pages. A GitHub Actions workflow (`.github/workflows/pages.yml`) assembles each file from text parts before deploy, because parts are committed through an API with small payload limits:

| Output file | Assembled from |
| --- | --- |
| `index.html` | `parts/index.*` |
| `compare.html` | `parts/compare.*` |
| `immunefi-report-template.html` | `parts/template.*` |
| `cantina-finding-template.html` | `parts/cantina.*` |
| `codehawks-report-template.html` | `parts/codehawks.*` |
| `checklist.html` | `parts/checklist.*` |
| `app.js` | `parts/app.*` |
| `engine.js` | `parts/engine.*` |
| `styles.css` | `parts/styles.*` |

`guide.js`, `robots.txt`, `sitemap.xml` and the IndexNow key file are copied as-is. Parts are generated, never hand-edited: the site sources live in the maker's workspace, where `node scripts/build-guides.mjs` rebuilds the five guide pages from shared header/footer partials and body files, and `node scripts/split-parts.mjs` writes `parts/*` and `manifest.sha256`. Each part must concatenate with the next one with no separator. If part files are updated in this repo, regenerate `manifest.sha256` in the same change.

**Stale-part guard.** `manifest.sha256` lists the SHA-256 of every deployed file. The workflow runs `sha256sum -c ../manifest.sha256` in `_site` after assembly; a missing or stale part fails the build before deploy. In the workspace, `node --test test/*.test.mjs` checks that every `dist/parts/<name>.*` group concatenates byte for byte to the matching site file, that `manifest.sha256` matches those files, and that each guide page equals the output of the shared partials and body file.

The Vercel project `auditpack-builder` serves `https://auditpack-builder.vercel.app/` by rewriting every path to GitHub Pages. It holds only `vercel.json` and `probe.txt` — do not add an `index.html` there, because a local file wins over a rewrite.

## Sources (formats checked 19 December 2026)

- Immunefi: How to Submit Bug Reports That Get Paid; immunefi.com/rules
- Cantina: Submission Guidelines; Finding Submission Examples
- CodeHawks: How to Present Your Findings
- Code4rena closed on 3 December 2026; Sherlock's contest format is marked deprecated

Platforms change their forms and contests add their own rules. The live program or contest page wins over this tool and these guides.

## License

Code and text © Ultiwrite. Not affiliated with Immunefi, Cantina or Cyfrin.
