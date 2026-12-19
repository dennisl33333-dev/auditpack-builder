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
- [Immunefi report template, section by section](https://auditpack-builder.vercel.app/immunefi-report-template.html)
- [12-point pre-submit checklist](https://auditpack-builder.vercel.app/checklist.html)

## Paid help from Ultiwrite (optional)

- [Triage-Ready Audit Pack — $12](https://ultiwrite.gumroad.com/l/triage-ready-audit-pack): platform templates, worked good and bad examples, the 25-point checklist, a severity worksheet and answers to 12 triage objections.
- [Audit Submission-Pack Review — $99](https://ultiwrite.gumroad.com/l/audit-submission-pack-review): a human read-only review of one submission pack in 48 hours.
- [The Agent Bounty Field Guide — $9](https://ultiwrite.gumroad.com/l/agent-bounty-field-guide): where AI agents get paid, checked December 2026.

No product promises a payout, a valid finding or a contest win.

## How this repo is built

The site is static and served from `/` on GitHub Pages. A GitHub Actions workflow (`.github/workflows/pages.yml`) assembles each page from text parts before deploy, because the parts are committed through an API with small payload limits:

| Output file | Assembled from |
| --- | --- |
| `index.html` | `parts/index.*` |
| `compare.html` | `parts/compare.*` |
| `immunefi-report-template.html` | `parts/template.*` |
| `checklist.html` | `parts/checklist.*` |
| `app.js` | `parts/app.*` |
| `engine.js` | `parts/engine.*` |

`styles.css`, `robots.txt` and `sitemap.xml` are copied as-is. To change a page, edit the part file that holds the text. Each part must concatenate cleanly with the next one with no separator.

The Vercel project `auditpack-builder` serves `https://auditpack-builder.vercel.app/` by rewriting every path to GitHub Pages. It holds only `vercel.json` and `probe.txt` — do not add an `index.html` there, because a local file wins over a rewrite.

## Sources (formats checked 19 December 2026)

- Immunefi: How to Submit Bug Reports That Get Paid; immunefi.com/rules
- Cantina: Submission Guidelines; Finding Submission Examples
- CodeHawks: How to Present Your Findings
- Code4rena closed on 3 December 2026; Sherlock's contest format is marked deprecated

Platforms change their forms and contests add their own rules. The live program or contest page wins over this tool and these guides.

## License

Code and text © Ultiwrite. Not affiliated with Immunefi, Cantina or Cyfrin.
