# Where to look

Prefer the original: a filing over an article about it, a company post over a rewrite. Search results tell you where to look. They aren't sources in themselves.

## Listed companies

What to find: the latest results, the earnings call, and material announcements.

1. The company's investor-relations page: results release, presentation, transcript, financial calendar.
2. The regulator or exchange:

| Market | Where |
|---|---|
| US | SEC EDGAR (10-K, 10-Q, 8-K; results are usually exhibit 99.1) |
| India | The company site and NSE (`nsearchives.nseindia.com`) PDFs open most reliably. BSE often blocks automated page loads |
| UK | London Stock Exchange RNS |
| EU | The company's regulatory news page, or the national regulator |
| Japan | TDnet, EDINET |
| Hong Kong | HKEXnews |
| Australia | ASX announcements |
| Canada | SEDAR+ |
| Elsewhere | Search "<exchange> company announcements" |

3. Third-party transcripts are fine when there's no official one. Label them.

From a call, pull: the numbers, what they're betting on, where money is going, what worked, what didn't, what analysts pressed on, what management wouldn't answer, and what changed from the previous call.

**Fiscal years differ.** Confirm the period from the document's own words ("quarter ended 30 September 2026"), never from the filing date. Write the months the first time you use a quarter label.

## Private companies

They hold no earnings calls, so build the picture from several weaker signals and say how strong each one is.

| Signal | Where | Strength |
|---|---|---|
| Filed accounts | National company registers, and press that reports them. Often a year or more old, so give the period | Strong |
| Funding and valuation | Company announcement, lead investor's post, named reporting | Strong for the amount; valuation is often "reported" |
| Launches, pricing, shutdowns | Company blog, changelog, help centre, pricing page, app version notes | Strong |
| Leadership | Company post or credible press | Strong |
| Customers and contracts | Case studies, tender portals | Medium |
| Hiring | Careers page: which roles, where, how many. Compare with last time | Medium; a direction, not proof |
| App ratings and reviews | See below | Medium |
| "Sources say" reports | Named outlet only | Weak; label as reported |

## The industry

Regulators and ministries, central statistics, trade bodies, courts and competition authorities, and one or two respected trade publications. Save the ones that prove useful in `state.json` under `useful_sources`, and try them first next time.

## App ratings and reviews

Only for companies with a consumer app.

- **Apple:** `scripts/app_store_ratings.py` gives ratings and counts. It needs Python and no packages. The path is relative to this skill's folder, not the tracker's, so use its full path.
  - First time: `python3 scripts/app_store_ratings.py --country de --search "Example Charge"`; it lists several matches, often unrelated apps with similar names. Check the publisher or the app's website before saving the ID in the profile, because some brands publish through an agency.
  - After that: `python3 scripts/app_store_ratings.py --country de --id 123456789`
  - The command may be `python` or `py` on Windows.
- **Google Play:** open `https://play.google.com/store/apps/details?id=<package>&gl=<COUNTRY>&hl=en` and read the rating and count.
- With a browser, read the newest 50 or so reviews. Look for complaints that repeat, and for workarounds: things users do that the product wasn't designed for. Check the dates, because the sort order can fail silently.
- Report a rating only when it moved by 0.1 or more, or when recent reviews tell a different story from the headline score. People who write reviews skew negative; say so.

## Dates and traps

- Use the date of the event, not the article. Rewrites and "updated" pages make old news look new.
- Check that a figure belongs to the tracked company and not its parent or a namesake.
- Market-size numbers from report-selling sites aren't usable without a named method.
- For paywalled pieces, use the headline only and mark it (unverified), or find the original.
