# Kipra Research

The public home for Kipra's internet-measurement research: we measure how much AI
infrastructure is exposed on the public internet, and publish what we find.

This repository is the source of **research.kipra.dev**. It is the public reference
that backs the scanner attribution at [kipra.dev/scanning](https://kipra.dev/scanning),
and where Kipra's research reports are published.

## Contents

- `index.html` — what we research and how we work
- `reports.html` — published reports (first ones in preparation)
- `scanning.html` — scanning policy (mirrors kipra.dev/scanning)
- `disclosure.html` — responsible disclosure policy
- `about.html` — about and contact
- `css/`, `js/`, `assets/` — styles, theme toggle, brand fonts

A static site — plain HTML and CSS, no build step. Light and dark themes.

## Scanning

Our research scanners are identifiable and opt-out friendly:

- User agent: `KipraResearch/1.0 (+https://kipra.dev/scanning)`
- Source IPs are published before scanning begins.
- Opt out: email `optout@kipra.dev` with the addresses or ranges to exclude.

See the [scanning policy](scanning.html) for the full rules.

## Contact

- Research & reports — research@kipra.dev
- Opt out of scanning — optout@kipra.dev
- Security & disclosure — security@kipra.dev

© 2026 Kipra · Built in India
