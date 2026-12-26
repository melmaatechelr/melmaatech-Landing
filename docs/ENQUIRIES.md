# Enquiries and job applications

The website works on static hosting. A visitor reviews the message, then opens an email app or copies the draft to webmail. The recipient is support@melmaa.com. Job applications always use email so applicants can attach a resume before sending. The site never uploads resumes.

## Optional direct delivery for student and business enquiries

On a deployment that serves the Vercel function in `api/enquiries.js`, set the server environment variable `LEAD_WEBHOOK_URL` to an HTTPS endpoint owned by your team. Set `LEAD_WEBHOOK_TOKEN` if the receiver uses bearer authentication. Keep both values out of the client bundle. Configure the receiver to store incoming records in your lead system and restrict access to authorised staff. Set a retention policy and rate limits appropriate to your organisation before enabling the endpoint.

When a draft opens, the browser checks `GET /api/enquiries` without sending the form data. The **Send enquiry** button appears only when the server reports that delivery is enabled. Clicking it sends a JSON request. The server validates the payload, adds a unique ID and UTC time, and forwards it to the configured URL. A sample record follows.

```json
{
  "kind": "training",
  "subject": "Industrial Training enquiry",
  "email": "student@example.com",
  "body": "Program: Industrial Training\nName: Example Student\nPlease share the next available dates.",
  "id": "533452ff-32f2-4858-b91f-cfa37512bddd",
  "receivedAt": "2026-12-26T10:00:00.000Z"
}
```

The other supported kind is `project`. Return a 2xx response after accepting the record. A timeout or failed response keeps the email draft available and reports that delivery could not be confirmed. The website does not keep a separate database of messages. Static builds and local Vite preview default to email.

## Verification

- Run `npm run check` to lint, type-check, build all pages and run the regression suite. The delivery test uses a simulated receiver and sends no external requests.
- Run `npm run images` after replacing source photos, then commit the WebP variants. The development server and build use `scripts/public-files.json`.
- Edit the batch month and platform links in `seo-pages.json`. Run `npm run site:assets` after any change to the batch, then run `npm run check`. Before changing a batch, add its current path to `legacyTrainingPaths` in `src/lib/site.ts` so existing links keep working. Program descriptions and interest IDs live in `src/lib/programs.ts`.
