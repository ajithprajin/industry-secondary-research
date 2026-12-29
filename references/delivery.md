# Delivery

The markdown file in `digests/` is always the master copy. Everything else is made from it.

Check before delivering:
- The destination matches the profile, and on a scheduled run it also matches the task's prompt. If they disagree, save the file, deliver nowhere, and report the mismatch.
- For anything that reaches other people, `auto_send` is true. If it isn't, create a draft.

| Kind | How |
|---|---|
| File | The markdown is enough. If the user asked for Word or PDF, use a document skill or tool that's already available. Otherwise write a self-contained HTML file, which opens anywhere and prints to PDF |
| Document | Add the new edition at the top, under the title. Leave earlier editions and the user's edits alone. Create the document on the first run and save its URL in `target`. Open it to other people only if the user named them |
| Email | Subject: `<Industry> digest, <D Mon>: <the lead item in about 8 words>`, for example `EV charging digest, 12 Jan: Fastned beats its Q4 sales target`. Put the digest in the body, not only as an attachment |
| Chat | Post the bottom line, the top three changes with links, and a link to the full digest if the audience can open it. Otherwise put the full digest in a reply in the thread. For a draft, or where there are no threads, use one message: the bottom line and top three changes |
| Reply | Give the full digest in this conversation |

- A path on this device is useless to anyone else, so don't put one in an email or chat message.
- Quiet editions are delivered too, unless the user asked to skip them. Silence looks like a failure.
- If the connector is missing, add the date to `undelivered` in `state.json`.
- Send once. If you can't tell whether a message went out, check before trying again.
