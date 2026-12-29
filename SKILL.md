---
name: beauty-earnings-digest
description: Track earnings calls for listed Indian beauty, fashion and D2C ecommerce companies (Nykaa, Honasa/Mamaearth, Lenskart, Meesho). Finds new call transcripts, downloads them, and keeps one short Word brief per company up to date with bets, risks, spending, what worked, what didn't, key numbers and the change from the previous quarter. Use when the user asks for the beauty earnings digest, the weekly beauty market analysis, "any new earnings calls from Nykaa/Honasa/Lenskart/Meesho", "update the company briefs", or to add a company to the tracked set, and for scheduled weekly runs. For a full industry study covering market size, app reviews and regulation, use a broader market-research skill instead.
---

# Beauty & D2C earnings digest

The reader is a senior product manager following Indian beauty, fashion and D2C ecommerce. On each run, check for new earnings-call transcripts, download any new ones, and update one short Word brief per company. Most weeks nothing is new; a quick, honest "nothing new" is a good result.

## Setup

**Base folder.** Read `config.local.md` in this skill's folder; it holds one line, `base: <absolute path>`. If it is missing:
- With the user present, ask where to keep the files, then write `config.local.md`.
- On an unattended run, use `~/Documents/Beauty earnings briefs` and say so in the reply.

**Files under the base folder:**
- `transcripts/<Quarter>/<Doc name>_<QuarterNoDash>.pdf`, e.g. `transcripts/Q2-FY27/Nykaa_Q2FY27.pdf`
- `Company briefs/_source/<Doc name>.html`: the editable source of each brief
- `Company briefs/<Doc name> - Earnings Brief.docx`: generated from that source

Create missing folders as needed.

**Companies.** The tracked set, exchange codes and page links are in `references/companies.md`. To track another company, add a row there.

**Tools.** Needs macOS (`textutil`), `pdftotext` (from poppler) and Claude in Chrome. If one is missing, say which step it blocks. Don't install packages.

## Indian fiscal quarters

The fiscal year ends 31 March, so FY27 is Apr 2026–Mar 2027.

| Quarter | Months | Call usually held |
|---|---|---|
| Q1 | Apr–Jun | Jul–Aug |
| Q2 | Jul–Sep | Oct–Nov |
| Q3 | Oct–Dec | Jan–Feb |
| Q4 | Jan–Mar | Apr–May |

Confirm the quarter from the transcript text ("Q2 FY27", "quarter ended September 30, 2026"), never from the filing date alone.

## Step 1: Find new transcripts

List `transcripts/` first, and note the latest quarter held for each company.

If every company already has the latest completed quarter whose call window has opened, no newer call is due. On a scheduled run, skip the web check, go to step 3, and say in the reply that the sites weren't checked. If the user asked in person, check anyway.

Otherwise follow `references/finding-transcripts.md`: BSE announcements first, Trendlyne as the fallback. If a site blocks you or Chrome isn't connected, finish what you can and report what was skipped. Never report "no new transcripts" for a company you couldn't check.

## Step 2: Download and verify

1. Download from the BSE PDF URL with `curl -sL`. If an `AttachLive` URL returns an HTML "page moved" page, try the same filename under `AttachHis`, and vice versa.
2. Check with `file` that it is a PDF.
3. Run `pdftotext` and confirm the company and the quarter from the text.
4. Save it in the right quarter folder. Skip duplicates.

Close any Chrome tabs you opened.

## Step 3: Update the briefs

| Situation | Action |
|---|---|
| No brief exists | Build it from the latest transcript on file |
| A transcript is on file for a quarter newer than the brief's latest section | Add a section for that quarter |
| Neither | Leave the brief untouched |

Read the full transcript before writing. Start new briefs from `assets/brief-template.html`. When editing an existing source, keep its styles and any edits the user made.

Each brief runs 1–2 pages, newest quarter first:

1. **Title and status line:** "<Company> — Earnings Call Brief", then "Last updated: <date> · Latest call: <quarter>, held <call date>".
2. **One section per quarter**, with six labelled bullets:
   - **Bets:** what management is building or buying
   - **Risks:** what they flagged, and what analysts pressed on
   - **Where the money is going:** capex, stores, marketing, acquisitions
   - **What worked**
   - **What didn't:** include slowdowns and questions management declined to answer
   - **Numbers called out:** figures stated by management, such as GMV, revenue growth, EBITDA margin, orders, CAC and store counts
3. **Change vs previous quarter**, under the newest section only: 2–3 bullets, written only if the previous quarter's transcript is on file.
4. **At most four quarters.** Drop the oldest beyond that.

Writing rules: use names and numbers, at most two short direct quotes per section, and no filler. Every figure must appear in the transcript. Before finishing, search the `pdftotext` output for each headline number you used. If a figure isn't disclosed, leave it out or say so.

Build the Word file and check it:

```bash
textutil -convert docx "<base>/Company briefs/_source/<Doc name>.html" -output "<base>/Company briefs/<Doc name> - Earnings Brief.docx"
file "<base>/Company briefs/<Doc name> - Earnings Brief.docx"
```

`file` should report "Microsoft Word 2007+".

## Finish

Reply in 2–4 lines: which transcripts were new, which briefs were created or updated, anything skipped, and the folder path. If nothing changed, say "No new transcripts this week" and when each company's next call is likely.

## Running it weekly

Create a scheduled task for Monday mornings with this prompt:

> Use the beauty-earnings-digest skill. This is an unattended run: if a site blocks you or Chrome isn't connected, skip that step, finish the rest, and list what you skipped.
