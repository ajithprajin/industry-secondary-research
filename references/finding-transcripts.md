# Finding transcripts

Use Claude in Chrome for both sources. Load its tools in one ToolSearch call.

## 1. BSE corporate announcements (preferred)

https://www.bseindia.com/corporates/ann.html

1. In "Security Name", type the company name and pick the suggestion.
2. Set "From Date" to about 120 days ago with the date picker.
3. **Read the field back before submitting.** It has reset itself to today on a past run, which makes the search come back empty. If it resets again after a second try, switch to Trendlyne.
4. Click Submit, and check every page of results ("Next").
5. Collect rows titled "Earnings Call Transcript". PDF links look like `https://www.bseindia.com/xml-data/corpfiling/AttachHis/<uuid>.pdf`.

## 2. Trendlyne (fallback)

Use the conference-calls pages in `companies.md`. Looking at the list costs no download quota.

- Each transcript's "pdf" link (`/get-document/post/pdf/<id>/`) redirects to the BSE PDF. Open it in the tab and read `location.href`.
- This may need the user's own signed-in Trendlyne account. If you see a sign-in page, skip Trendlyne and report it; don't sign in for them.
- Free accounts have a small daily download limit. If you land on `trendlyne.com/member/daily-runout/`, stop using Trendlyne for this run.
- Check that the list you read includes recent calls. If only older ones appear, report that company as unconfirmed, not as "nothing new".

## Limits

Don't call BSE's JSON API (`api.bseindia.com`) directly, and don't spoof request headers.
