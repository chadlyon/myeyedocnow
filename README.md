# The Dry Eye Doctor

A Next.js website for Dr. Dianna Cho, OD, focused on personalized dry eye care
for Wayne, Pennsylvania and the Main Line. The site is configured for
`myeyedocnow.com`.

## Run locally

Install Node.js 22 or later, then:

```sh
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

## Social preview image

The Open Graph and Twitter image defaults to `https://myeyedocnow.com/og-preview.png`.
`SOCIAL_PREVIEW_ORIGIN` is read at request time. For a preview container, pass
its public origin (for example, `-e SOCIAL_PREVIEW_ORIGIN=https://preview.myeyedocnow.com`
to `docker run`) so social inspectors fetch that deployment's image. No image
rebuild is needed; omit the variable in production to use the default domain.

## Contact form email

The contact form sends a plain-text inquiry through the Resend API. Configure
these environment variables for local development and production:

```text
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=the-inbox-that-receives-inquiries@example.com
CONTACT_FROM=The Dry Eye Doctor <inquiries@your-verified-domain.com>
```

Verify the sender domain with Resend before using the form. Without all three
values the API returns a service-unavailable response, and the page offers
Dr. Cho's direct email address as an alternative. The form only requests
contact details; it does not request health information.

## Run with Docker

Build the image from the repository root:

```sh
docker build -t the-dry-eye-doctor .
```

Run the site, passing the email settings if you want the contact form enabled:

```sh
docker run --rm -p 3001:3001 \
  -e RESEND_API_KEY=your_resend_api_key \
  -e CONTACT_EMAIL=the-inbox-that-receives-inquiries@example.com \
  -e "CONTACT_FROM=The Dry Eye Doctor <inquiries@your-verified-domain.com>" \
  the-dry-eye-doctor
```

Then open [http://localhost:3001](http://localhost:3001). The container uses
Next.js standalone output and runs as the unprivileged `node` user.

Responsive Tools (github.com/ajlkn/responsive-tools)