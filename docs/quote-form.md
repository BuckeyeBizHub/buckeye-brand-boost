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
| `QUOTE_WEBHOOK_URL` | Where requests go. The Zapier webhook address (see below). |
| `BLOB_READ_WRITE_TOKEN` | Lets the form take a photo. Vercel added it with the public Blob store `bbh-quote-uploads` (the "read-write token" box has to be checked). |
| `NEW_QUOTE_FORM` | `on` switches the live site to the new form. Set it only after David has tested. |

## The Zapier side

"BBH website quote form (new)" (made Dec 28, 2026) catches the request and emails
david@buckeyebizhub.com, with the file attached, or a link when it won't attach.
It runs beside "BBH quote request alert", which still handles Fillout. Copy its
webhook address from the first step in Zapier into `QUOTE_WEBHOOK_URL`. Never put
that address in this repo.

A photo or file is also saved in Google Drive, in "BBH - Quote uploads", in a new
folder named "Name - date". The email links to that folder. If Drive fails, the
email still goes out and says the file did not save.

## What gets sent

`name, email, phone, need, size, note, reorder, files [{url, filename}], source,
page, submittedAt`. Fillout's own results list does not get these: requests sent
in through Fillout's API skip its emails and workflows.
