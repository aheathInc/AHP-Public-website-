/**
 * Supabase project that stores news and announcements.
 * Both values are public by design (Supabase "Project URL" and "anon public"
 * key); row-level security in supabase/schema.sql decides who can change what.
 * Never put the service_role key here.
 * Leave them empty to hide news: the site then shows "No news yet".
 */
export const NEWS_BACKEND = {
  url: "",
  anonKey: "",
} as const;
