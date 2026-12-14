/**
 * Supabase project that stores news and announcements.
 * Both values are public by design (Supabase "Project URL" and "anon public"
 * key); row-level security in supabase/schema.sql decides who can change what.
 * Never put the service_role key here.
 * Leave them empty to hide news: the site then shows "No news yet".
 */
export const NEWS_BACKEND = {
  url: "https://bbnyebynunnhjbxuaeho.supabase.co",
  anonKey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJibnllYnludW5uaGpieHVhZWhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxMzEzMDMsImV4cCI6MjExMjcwNzMwM30.WadiH2CI2ixB8mMZHRSQOWTux4eXVXxgM_QFMnBsKps",
} as const;
