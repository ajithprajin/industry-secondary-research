# Digest format

Aim for a two- to three-minute read: about 400–600 words, or up to about 1,800 for a baseline with calls and reviews (links not counted). Rank by importance, not by company.

## Regular edition

```markdown
# <Industry>, <geography>: <D Month YYYY>
Covers <last run> to <today> · <n> companies tracked · Edition <n>

**Bottom line:** <One or two sentences. What is different now, and what it means.>

## What changed
1. **<What happened, with the number.>** <One or two sentences of substance.> ([source](url), D Mon)
   **Why it matters:** <One sentence, specific to a product manager in this industry.>

## Numbers that moved
| Company | Metric | Before | Now | Source |

## What the earnings calls add
- <Only when a tracked company has just reported.>

## What users are saying
- <Only when reviews were read, about once a month.>

## If it comes up
- <A line they could say in a meeting, and the evidence behind it.>

## Next to watch
- **<Date>**: <event> (confirmed / expected)

## Not checked
- <What, and why.>

No material change: <companies you got usable, current results for>.
```

- **What changed:** 3–7 items. Two strong items beat seven thin ones.
- **Numbers that moved:** a table of figures with an earlier value in `state.json`, or a prior-period value given by the same source. Compare like-for-like periods only, never a full year with a quarter. Don't repeat numbers already in What changed. Leave the section out if there's nothing to add.
- **New to this tracker:** only when `needs_baseline` has names. One row per company, in the baseline table's format, placed after What changed.
- **What the earnings calls add:** 3–6 bullets the headlines missed, each with a page number and a link to the transcript. Include one on what management avoided answering.
- **What users are saying:** how many reviews, from which dates, and that reviewers skew negative. In a baseline, a table with columns App | Store rating | 1–2★ share of recent written reviews | What the low reviews are about. After that, report only what changed since the last check. Always include **Workarounds**: a table with columns What people do | Where, with the count | What it suggests.
- **If it comes up:** 2–3 lines. This is interpretation, so start each with **Read:**. It should be a view someone could disagree with.
- **Next to watch:** a known item whose date is close belongs here, not in What changed.
- **Not checked:** always present, one line per gap. Write "Nothing skipped" when that's true.

## Baseline edition

Same title and bottom line, with "Baseline edition" in place of the edition number. Replace **What changed** and **Numbers that moved** with:

- **Where each company stands:** one line explaining units and fiscal periods if needed, then a table with columns Company | Status | Latest hard number (with its period) | Current bet | Biggest worry. Link the source in the cell. "Not disclosed" is a valid entry.
- **What the earnings calls add** and **What users are saying**, both in full.
- **What's moving the industry:** 3–5 items in the What changed format, from about the last three months. Label anything older with its date.

## Quiet edition

```markdown
# <Industry>, <geography>: <D Month YYYY>
Covers <last run> to <today> · <n> companies checked · Edition <n>

**Nothing material changed.** <Optional: one line on the closest thing to news, and why it didn't make it.>

**Next to watch:** <next dated events>
**Not checked:** <…>
```

## Style

- Lead with the fact and the number. "Raised €50m to fund depot charging", not "announced an exciting new chapter".
- State what a figure is compared with, and the period. "+18%" alone says nothing.
- Use plain words. Cut "significant", "robust", "landscape", "poised to" and anything that would be true of any company in any week.
- If "Why it matters" would fit any company, rewrite it or drop the item.
- Give local currency. Add a conversion only if the reader needs it.

**Weak:** Acme continues to strengthen its position with strong growth in its subscription business.
**Better:** Acme's subscriptions reached 31% of revenue in Jul–Sep, up from 22% a year earlier, after it cut the monthly price to €4.99.
