# The quote form

## Today (live site)

The Fillout form "BBH - Quote request" on /contact. An answer goes three places:

1. Fillout keeps it in the form's results.
2. Photos and files go to the Google Drive folder "BBH - Quote uploads".
3. The Zapier workflow "BBH quote request alert" emails david@buckeyebizhub.com.

## The new form

`src/components/quote/QuoteForm.tsx`, on the home page and /contact. It posts to
`/api/quote`, which checks it and passes it to the address in
`QUOTE_WEBHOOK_URL`. It says "I got it" only after that address answers ok.
Otherwise it says nothing was sent and shows the phone and email.

Preview links show the new form. The live site shows Fillout until
`NEW_QUOTE_FORM` is `on` (`src/lib/quote-form.ts`).

## Settings (Vercel only, never in this repo)

| Name | What it does |
|---|---|
| `QUOTE_WEBHOOK_URL` | Where requests go. A Zapier catch hook that emails David and files uploads in Drive. |
| `BLOB_READ_WRITE_TOKEN` | Lets the form take a photo. Vercel adds it when a public Blob store is connected. |
| `NEW_QUOTE_FORM` | `on` switches the live site to the new form. Set it only after David has tested. |

## What gets sent

`name, email, phone, need, size, note, reorder, files [{url, filename}], source,
page, submittedAt`. Fillout's own results list does not get these: requests sent
in through Fillout's API skip its emails and workflows.
