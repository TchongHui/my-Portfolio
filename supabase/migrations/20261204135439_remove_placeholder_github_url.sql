/*
# Remove unverified GitHub URL placeholder

This migration removes the generic GitHub homepage from the public profile because no personal GitHub URL was supplied. The portfolio will show a clearly labelled pending state instead of suggesting an unrelated profile.

1. Modified data
- `portfolio_profile.github_url` for the `main` profile is set to NULL.

2. Security and data safety
- No access policy changes are made.
- No rows are deleted and no columns are changed.
*/

UPDATE public.portfolio_profile
SET github_url = NULL,
    updated_at = now()
WHERE slug = 'main';
