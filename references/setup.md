# Set up a tracker

The user answers a few questions once; after that, runs never ask. Use the question tool if there is one. Otherwise ask in plain text with numbered options.

If the user already gave an answer, don't ask for it again.

## 1. Industry

Ask this first, on its own: **which industry, and which country or region?** Both shape the company list. If the answer is very broad ("healthcare"), offer 3–4 narrower slices and "keep it broad". Wait for the answer before researching.

## 2. Companies

Search before proposing. Listings, mergers and shutdowns move faster than your memory, so for every candidate find something from the last six months showing that it still operates and who owns it. A search result from a credible source is enough here. Aim for about 15 searches; one good industry roundup can settle several companies. Combining two or three companies in one search works for large names, not small ones. If you can't confirm a company, either leave it out or list it as "not confirmed recently", and don't put it in the suggested set. Keep what you find, because the baseline edition reuses it.

Build a list of **10–12**:
- **4–6 listed** and **4–6 private**. If the industry can't support that split, get as close as you can and say why.
- Mix incumbents, scaled challengers and early-stage companies.
- Cover different parts of the value chain and business models, not ten versions of the same company.
- Include at least one the user may not know, and say why it matters.
- A subsidiary of a listed group counts as neither: label it with its parent.

Show it as a numbered table, with your suggested starting set of 5–7 marked:

| # | Company | Status | What it does | Why track it |
|---|---|---|---|---|

Status is `Listed (EXCHANGE: TICKER)`, `Private (stage, last round or investor)` or `Part of <parent>`.

Then let the user pick any number, and add names of their own.

- **Plain text:** "Reply with numbers, or 'suggested' for the marked set. Add any others by name."
- **Question tool:** these often allow only four options per question. Ask as many multi-select questions as the list needs, such as "Listed (1 of 2)", and never merge two companies into one option. Put the status and reason in each option's description, because the user may see the question without the table.

If they pick only listed or only private companies, that's their call. Mention once what they'd miss. Above about 12 companies, warn that digests get longer and slower.

## 3. Schedule, destination and folder

Ask these three together, then follow up only on what the answers leave open, such as an email address:

1. **How often?** Weekly on Monday morning (suggested), every two weeks, monthly, or only when asked. Get the day and time, and take the timezone from the device, asking only if you can't tell.
2. **Where should the digest go?** Offer only what works in this session, checking which connectors are present:
   - *Created*: a file in the tracker folder, or a running document that only they can see (Claude Doc, Google Doc, Notion)
   - *Shared*: the same running document, opened to people they name
   - *Sent*: email or chat, to a named person or channel
   - *Here*: the reply in this conversation, which is the natural choice when there's no disk or connector

   For anything sent or shared, get the exact address, channel or people, and confirm that each edition may go out without a further check. If they'd rather look first, save it as a draft each time. No confirmation means draft.
3. **Which folder?** Suggest `<home>/Industry Digests/<industry-slug>/`. Skip this if there is no lasting local disk.

## 4. Create the folder

- Find the home folder from the system, not by guessing a path.
- If the tracker folder doesn't exist, create it along with `digests/` and `sources/`. If it exists and holds a profile, this is a change, not a setup. If it exists with other files in it, leave them alone and use a new subfolder.
- Write `profile.json` and an empty `state.json` (see `files.md`), then read both back to check they parse. With no disk, hold them until the baseline edition is done and give the user the finished versions once, at the end.

## 5. Schedule it

Use whatever scheduler this session has. The prompt must stand alone, because a scheduled run remembers nothing:

> Use the industry-secondary-research skill to run the digest for the tracker in `<absolute folder path>`. Work in that folder. This is an unattended run: ask nothing, and use the choices saved in profile.json. `<Delivery sentence>`. If something is blocked or missing, skip it, finish the rest and say what wasn't checked.

The delivery sentence depends on the destination:
- File, or no delivery: "Save the digest in the tracker's digests folder; send it nowhere."
- Document: "Add the digest to the top of `<URL>`."
- Email or chat: "Send the digest to `<exact address or channel>`; the user has approved sending without a check." If they haven't, "Save it as a draft to `<…>`; don't send it."

Naming the destination matters: many schedulers let an unattended run send something only when its own prompt says so.

- A scheduler on this device can use the local folder. A cloud scheduler can't see it, so use one only if the profile and state are kept in the destination document.
- "Every two weeks" isn't something cron can express. Schedule weekly, and set `cadence.min_days_between` to 13; a run that comes too soon ends in one line.
- With no lasting disk, replace the folder sentence with "for the tracker data in `<document URL>`", or "for the tracker data I'll paste below" if there's no document.
- If there is no scheduler, say so and give the user the prompt to schedule themselves. Never say it is scheduled when it isn't.
- Record the task ID in the profile. Tell the user anything they need to do for it to run, such as keeping the app open.

## 6. Run the baseline edition

Run it straight away unless the user would rather wait, and tell them it takes longer and uses more than later editions will. It shows them what they'll get, and gives the next edition something to compare against. Deliver it the same way as any other.

End with: the companies tracked, the schedule, the destination and the folder.

## Changing a tracker later

- **Add a company:** check its status, add it to the profile, and add its name to `needs_baseline` in `state.json`. The next edition researches it as a baseline and introduces it under **New to this tracker**.
- **Remove one:** move it to `companies_removed` with the date. Keep its `seen` and `figures` entries, but delete its `next_expected` and `open_questions` entries so runs stop following it.
- **Change the destination or schedule:** update the profile *and* the scheduled task's prompt, or the two will disagree. A new recipient needs the same confirmation as in step 3.
- **A company lists, merges or shuts down:** update its status during a run and report it as a change. Don't add a replacement without asking.
