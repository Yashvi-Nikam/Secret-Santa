# Secret-Santa
# Office Secret Santa (Supabase version)

Two files: `index.html` (the whole site) and `schema.sql` (the database).

## Setup (about 15 minutes)

1. Create a free project at supabase.com.
2. **SQL Editor** -> New query -> paste all of `schema.sql` -> Run.
3. **Table Editor -> allowed_emails** -> add your 25 colleagues' emails
   (or uncomment the insert at the top of schema.sql and edit it).
4. **Project Settings -> API**: copy the Project URL and the `anon` public key
   into the two constants at the top of the script in `index.html`.
   (The anon key is meant to be public. The security comes from the policies in schema.sql.)
5. **Authentication -> URL Configuration**: set Site URL to the address where you will host
   the page (e.g. your Netlify link). Add the same address under Redirect URLs.
6. Host `index.html`: drag it into app.netlify.com/drop, or use Vercel, GitHub Pages, etc.
7. Send the link to your colleagues. They enter their work email, click the magic link in
   their inbox, and they are in.

## Good to know

- Only emails in `allowed_emails` can read or write wishes. Anyone else can open the site
  but sees an "not on the list" message and no data.
- Supabase's built-in email sender is limited to a few emails per hour. For 25 people,
  set up your own SMTP (Authentication -> Emails -> SMTP Settings, e.g. Resend or Brevo),
  or invite people from Authentication -> Users -> Invite.
- Optional hardening: turn off "Allow new users to sign up" and invite each person instead.
- Photos are in a public bucket: anyone who has the exact photo URL can view it.
  They are not listed anywhere, but don't upload anything private.
- Test with 2 people before announcing it.
