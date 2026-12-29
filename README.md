# industry-secondary-research

A Claude skill that keeps you current on any industry. You choose the industry and the companies, public and private; it sends you a short, sourced digest of what changed since the last one.

## What it does

- **Asks once.** Industry and region first, then a researched pick-list of companies, then how often to run and where the digest should go. Your answers are saved, so scheduled runs ask nothing.
- **Uses the right sources for each company.** Full earnings-call transcripts and filings for listed ones; funding, launches, hiring and credible press for private ones.
- **Listens to users.** The first edition, and then about once a month, reads recent app reviews for repeated complaints and the workarounds people invent. This needs a browser Claude can use.
- **Leads with what changed** and why it matters. Quiet weeks get a few lines.
- **Checks itself.** A separate pass reopens the sources behind the headline claims, and every edition lists what couldn't be checked.
- **Runs anywhere.** No packages and no platform-specific steps. If a browser, connector or local disk is missing, it does what it can and says what it skipped.

## Install

Put this folder in your Claude skills folder, which is `.claude/skills/` inside your home folder on macOS, Linux and Windows:

```
git clone https://github.com/ajithprajin/industry-secondary-research.git <home>/.claude/skills/industry-secondary-research
```

Where skills are uploaded instead, zip the folder and upload it.

## Use

- "Track the EV charging industry in Europe for me"
- "What changed in my beauty digest since last time?"
- "Add Purplle to my beauty tracker"
- "Send the digest to the team channel from now on"

Each industry gets its own folder, by default `Industry Digests/<industry>/` in your home folder. It holds your choices, the history used for comparison, and every past edition.

## What's inside

| File | Purpose |
|---|---|
| `SKILL.md` | How a run works |
| `references/setup.md` | First-time questions, scheduling, later changes |
| `references/sources.md` | Where to look, by company type and country |
| `references/digest-format.md` | What an edition looks like |
| `references/delivery.md` | Files, documents, email and chat |
| `references/files.md` | Saved data formats |
| `scripts/app_store_ratings.py` | App Store ratings (optional, needs Python 3) |
| `scripts/play_store_reviews.js` | Collects recent Google Play reviews (optional, needs a browser) |
