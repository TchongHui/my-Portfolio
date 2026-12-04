/*
# Tighten public portfolio access

This migration narrows the Data API privileges and contact-message insert policy created for the portfolio. It does not change any stored rows or remove any columns.

1. Modified tables
- `portfolio_profile`: anonymous and authenticated visitors keep SELECT only.
- `portfolio_skills`: anonymous and authenticated visitors keep SELECT only.
- `portfolio_projects`: anonymous and authenticated visitors keep SELECT only.
- `contact_messages`: anonymous and authenticated visitors keep INSERT only; submitted messages remain unreadable from the browser.

2. Security changes
- Explicitly revoke unused INSERT, UPDATE, DELETE, and SELECT privileges from the public roles as appropriate.
- Re-grant only the operations used by the current portfolio experience.
- Replace the unrestricted contact insert check with server-side length and email-shape validation that matches the table constraints.

3. Important notes
- No rows are deleted or modified by this migration.
- Portfolio editing remains unavailable to public browser clients and should use a future trusted admin flow.
*/

REVOKE INSERT, UPDATE, DELETE ON public.portfolio_profile FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.portfolio_skills FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.portfolio_projects FROM anon, authenticated;
REVOKE SELECT, UPDATE, DELETE ON public.contact_messages FROM anon, authenticated;

GRANT SELECT ON public.portfolio_profile TO anon, authenticated;
GRANT SELECT ON public.portfolio_skills TO anon, authenticated;
GRANT SELECT ON public.portfolio_projects TO anon, authenticated;
GRANT INSERT ON public.contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit contact messages" ON public.contact_messages;
CREATE POLICY "Public can submit contact messages"
ON public.contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(trim(name)) BETWEEN 1 AND 120
  AND char_length(trim(email)) BETWEEN 3 AND 254
  AND position('@' IN email) > 1
  AND char_length(trim(message)) BETWEEN 1 AND 4000
);
