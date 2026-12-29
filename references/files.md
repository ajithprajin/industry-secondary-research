# Tracker files

Both are plain JSON, so any device can read them. Dates are `YYYY-MM-DD`. Paths inside them are relative to the tracker folder, except `prior_research`.

## profile.json: the user's choices

The choices in it change only when the user asks. You may fill in `ids` and correct a company's `status` as you learn more.

```json
{
  "tracker": "industry-secondary-research",
  "version": 1,
  "industry": "EV charging",
  "geography": "Europe",
  "slug": "ev-charging-europe",
  "created": "2026-01-05",
  "companies": [
    {
      "name": "Example Charge",
      "status": "listed",
      "listing": "AMS: EXMPL",
      "parent": null,
      "why": "Largest public network",
      "ids": { "website": "https://…", "investor_page": "https://…", "app_store_id": null, "play_package": null },
      "added": "2026-01-05"
    }
  ],
  "companies_removed": [],
  "cadence": { "label": "Weekly, Monday 08:30", "timezone": "Europe/Amsterdam", "min_days_between": null, "task_id": null },
  "destination": {
    "kind": "file",
    "target": "digests/",
    "auto_send": false,
    "confirmed_on": null
  },
  "prior_research": [],
  "focus": null
}
```

- `status`: `listed`, `private` or `subsidiary` (owned by an operating company; name it in `parent`). A company owned by a private-equity or infrastructure fund is `private`.
- `destination.kind`: `file`, `document`, `email`, `chat` (Slack, Teams and the like) or `reply` (this conversation; `target` is null). For a document other people can open, list them in `shared_with`. `target` is the exact path, URL, address or channel.
- `auto_send`: true only if the user agreed that editions go out without a check, with the date in `confirmed_on`.
- `cadence.min_days_between`: only for schedules cron can't express, such as every two weeks (13). Leave it null for weekly or monthly, or a baseline run midweek would cancel the first scheduled one. A run the user asks for ignores it.
- `focus`: anything the user especially cares about, in their words.

## state.json: what earlier editions know

Update it at the end of every edition.

```json
{
  "last_run": null,
  "editions": 0,
  "slow_signals_checked": null,
  "seen": [
    { "date": "2026-01-02", "company": "Example Charge", "headline": "Raised €50m Series C", "used": true, "url": "https://…" }
  ],
  "figures": {
    "Example Charge": {
      "revenue_q3_fy25": { "value": "€41.2m, +18% YoY", "as_of": "2025-09-30", "url": "https://…" }
    }
  },
  "ratings": [
    { "date": "2026-01-05", "company": "Example Charge", "store": "Google Play DE", "rating": 4.1, "count": 1820,
      "reviews_read": 350, "low_share": 0.62, "themes": { "support": 0.31, "crashes": 0.19 }, "workarounds": ["Pays in cash when the app hangs"] }
  ],
  "next_expected": [
    { "check_from": "2026-02-12", "when": "12 Feb 2026", "company": "Example Charge", "event": "Q4 results", "confirmed": true, "url": "https://…" }
  ],
  "open_questions": [],
  "useful_sources": [],
  "undelivered": [],
  "needs_baseline": []
}
```

- Use `"company": "Industry"` for anything that isn't about one company.
- `seen` holds every item published (`used: true`) and every item considered and dropped (`used: false`), so nothing is researched twice. Match on the event, not the URL; one story has many links. Prune entries older than 12 months.
- `figures` holds the latest value of each number worth comparing. Move a figure only when a newer period is reported.
- `ratings`: `reviews_read` onwards only when written reviews were read. `low_share` is the 1–2★ share of those in the window; each theme is a share of the 1–2★ ones. Don't store reviewers' names or raw review text.
- `next_expected`: `when` is what you'd tell the reader and can be vague ("early January"). `check_from` is the first day worth looking. `confirmed` is true only when the date has been announced.
- `open_questions`: things to check next time, each as `{ "question", "added", "tries" }`. Only list what could change a future edition. Clear an entry once answered, or after three tries.
- `needs_baseline`: companies added since the last edition. Clear each one once it has been introduced.
- `undelivered`: dates of editions that couldn't be delivered. The next edition that does go out mentions and links or includes them; don't send them separately.

**Set `last_run` to today only when the scan covered most companies.** A company counts as covered if a search or its news page returned usable results, even if there was no news. If some couldn't be checked, add them to `open_questions` with the date they were last covered, so the next run looks back far enough for them.

Write to a temporary file and then replace the original, so an interrupted run can't leave half a file. If fields are missing because the file came from an older version, add them with empty values and carry on. If `state.json` won't parse, keep it as `state.broken.json`, rebuild what you can from the last two digests, and say so.

## With no lasting disk

On a phone, in a web chat or in a cloud run, the folder may not exist next time. Put both blocks at the end of the destination document under the heading **Tracker data (used by the next run)**, and read them from there first. If there is no document either, end the reply with both blocks and ask the user to paste them back next time. Leave out email addresses and channel names if other people can see the document.
