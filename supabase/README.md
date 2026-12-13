# News and announcements (Supabase)

Admins sign in at `/admin` with an email and password, then write, preview,
publish, edit and delete posts. Published posts appear on `/news`, on the home
page and at `/news/post?slug=…` for every visitor straight away, with no
rebuild. The website stays a static site, so it works on any host; only the
browser talks to Supabase.

## One-time setup (about 10 minutes)

1. **Create a project** at <https://supabase.com/dashboard> (the free plan is fine).
2. **Create the tables and rules.** Open **SQL Editor → New query**, paste all of
   [`schema.sql`](schema.sql) and choose **Run**.
3. **Turn off public sign-ups** so nobody can make their own account:
   **Authentication → Sign In / Providers**, and switch off
   **Allow new users to sign up**. Keep the Email provider itself on.
4. **Create each admin's login:** **Authentication → Users → Add user → Create
   new user**, enter their email and a strong password, and tick
   **Auto Confirm User**.
5. **Give them publishing rights.** In the SQL Editor, run (with their email):
   ```sql
   insert into public.admins (user_id, email)
   select id, email from auth.users where email = 'person@example.com';
   ```
   To remove someone later: `delete from public.admins where email = 'person@example.com';`
6. **Connect the website.** From **Project Settings → API**, copy the
   **Project URL** and the **anon public** key into
   `src/app/content/news-config.ts`, then commit. Your host rebuilds the site.
   Never use the `service_role` key in the website.

## How it is protected

- Row-level security: anyone can read *published* posts; only users listed in
  `public.admins` can see drafts, add, change or delete posts, or upload images.
- The anon key in the website can only do what those rules allow.
- Images go to the public `news-images` bucket (JPG, PNG or WebP, up to 5 MB).

## Writing posts

Leave a blank line between paragraphs. Start a line with `## ` for a heading
or `- ` for a list item. Links: `[link text](https://example.com)`. Text is
always shown as text, never as HTML.
