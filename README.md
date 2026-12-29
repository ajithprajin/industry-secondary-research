# beauty-earnings-digest

A Claude Code skill that follows earnings calls for listed Indian beauty, fashion and D2C companies: Nykaa, Honasa (Mamaearth), Lenskart and Meesho.

It looks for new call transcripts, downloads them from BSE, and keeps one 1–2 page Word brief per company: bets, risks, where the money is going, what worked, what didn't, key numbers, and the change from last quarter.

## Install

```bash
git clone https://github.com/ajithprajin/beauty-earnings-digest.git ~/.claude/skills/beauty-earnings-digest
```

Then tell the skill where to keep its files by creating `config.local.md` in that folder (git ignores it):

```
base: /absolute/path/to/your/folder
```

## Use

Ask Claude to "run the beauty earnings digest", or schedule it for Monday mornings with the prompt at the end of [SKILL.md](SKILL.md).

## Needs

- macOS, for `textutil`
- `pdftotext`, from poppler
- Claude in Chrome, to search BSE and Trendlyne
- A Trendlyne account (optional), for the fallback source

## Change the companies

Edit [references/companies.md](references/companies.md).
