/*
# Add certifications and education content

This migration adds the two remaining content collections needed for the recruiter-facing portfolio. Both collections are public presentation data with no sign-in or ownership model. Certificate links and image links remain nullable so the site can show honest placeholders until real files are supplied.

1. New tables
- `portfolio_certifications`
  - `id`: stable record identifier.
  - `title`: certificate or training title.
  - `organiser`: issuing organisation or training type.
  - `date_label`: human-readable date or period.
  - `duration_label`: optional duration text.
  - `achievement_label`: optional achievement text.
  - `description`: concise verified description.
  - `certificate_url`: optional real certificate link.
  - `image_url`: optional real certificate image.
  - `sort_order`: display order.
  - `is_published`: whether visitors should see the record.
- `portfolio_education`
  - `id`: stable record identifier.
  - `degree`: programme name.
  - `institution`: school or university name.
  - `location`: optional location text.
  - `date_label`: human-readable study period.
  - `result_label`: optional CGPA or result text.
  - `description`: optional supporting detail.
  - `sort_order`: display order.
  - `is_published`: whether visitors should see the record.

2. Security
- Row Level Security is enabled on both tables.
- Anonymous and authenticated visitors can read only published records.
- Public clients cannot insert, update, or delete records.
- Grants are limited to SELECT for the public roles.

3. Seed content
- Adds the three supplied certificates and achievement records.
- Adds the Bachelor of Computer Science education record for UTS.
- Seed writes are idempotent and use stable titles/programme values rather than copied generated identifiers.

4. Important notes
- No certificate image, certificate ID, accuracy claim, or external URL is fabricated.
- The UI will show a clearly labelled placeholder until a real certificate asset is provided.
- No existing rows or columns are removed or changed.
*/

CREATE TABLE IF NOT EXISTS public.portfolio_certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL UNIQUE,
  organiser text NOT NULL,
  date_label text NOT NULL,
  duration_label text,
  achievement_label text,
  description text NOT NULL,
  certificate_url text,
  image_url text,
  sort_order smallint NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.portfolio_education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  degree text NOT NULL,
  institution text NOT NULL,
  location text,
  date_label text NOT NULL,
  result_label text,
  description text,
  sort_order smallint NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  UNIQUE (degree, institution)
);

ALTER TABLE public.portfolio_certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_education ENABLE ROW LEVEL SECURITY;

REVOKE INSERT, UPDATE, DELETE ON public.portfolio_certifications FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.portfolio_education FROM anon, authenticated;
GRANT SELECT ON public.portfolio_certifications TO anon, authenticated;
GRANT SELECT ON public.portfolio_education TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read published certifications" ON public.portfolio_certifications;
CREATE POLICY "Public can read published certifications"
ON public.portfolio_certifications FOR SELECT
TO anon, authenticated
USING (is_published = true);

DROP POLICY IF EXISTS "Public cannot create certifications" ON public.portfolio_certifications;
CREATE POLICY "Public cannot create certifications"
ON public.portfolio_certifications FOR INSERT
TO anon, authenticated
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot edit certifications" ON public.portfolio_certifications;
CREATE POLICY "Public cannot edit certifications"
ON public.portfolio_certifications FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete certifications" ON public.portfolio_certifications;
CREATE POLICY "Public cannot delete certifications"
ON public.portfolio_certifications FOR DELETE
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public can read published education" ON public.portfolio_education;
CREATE POLICY "Public can read published education"
ON public.portfolio_education FOR SELECT
TO anon, authenticated
USING (is_published = true);

DROP POLICY IF EXISTS "Public cannot create education" ON public.portfolio_education;
CREATE POLICY "Public cannot create education"
ON public.portfolio_education FOR INSERT
TO anon, authenticated
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot edit education" ON public.portfolio_education;
CREATE POLICY "Public cannot edit education"
ON public.portfolio_education FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete education" ON public.portfolio_education;
CREATE POLICY "Public cannot delete education"
ON public.portfolio_education FOR DELETE
TO anon, authenticated
USING (false);

INSERT INTO public.portfolio_certifications (
  title,
  organiser,
  date_label,
  duration_label,
  achievement_label,
  description,
  sort_order
)
VALUES
  (
    'Sarawak X Singapore Friendship AI Design Hackathon',
    'Makeramai Makerspace',
    '6 September 2025',
    NULL,
    'Participant',
    'Participated in an AI Design Hackathon involving creative problem-solving and the exploration of artificial intelligence applications.',
    1
  ),
  (
    'ScienceDirect Virtual Training',
    'Virtual Training',
    'Date to be added',
    NULL,
    NULL,
    'Participated in a virtual training session related to academic research and the use of ScienceDirect resources.',
    2
  ),
  (
    'InduTwin Smart Cities B2 CEFR',
    'InduTwin Smart Cities initiative',
    'October – November 2024',
    '20 hours',
    '90% score',
    'Completed a B2 CEFR-related learning programme under the InduTwin Smart Cities initiative.',
    3
  )
ON CONFLICT (title) DO UPDATE SET
  organiser = EXCLUDED.organiser,
  date_label = EXCLUDED.date_label,
  duration_label = EXCLUDED.duration_label,
  achievement_label = EXCLUDED.achievement_label,
  description = EXCLUDED.description,
  sort_order = EXCLUDED.sort_order,
  is_published = true;

INSERT INTO public.portfolio_education (
  degree,
  institution,
  location,
  date_label,
  result_label,
  description,
  sort_order
)
VALUES (
  'Bachelor of Computer Science',
  'University of Technology Sarawak (UTS)',
  'Sarawak, Malaysia',
  'Expected graduation · 2027',
  'Current CGPA · 3.29 / 4.00',
  'Exploring software development, web technologies, artificial intelligence, and machine learning through academic work and practical projects.',
  1
)
ON CONFLICT (degree, institution) DO UPDATE SET
  location = EXCLUDED.location,
  date_label = EXCLUDED.date_label,
  result_label = EXCLUDED.result_label,
  description = EXCLUDED.description,
  sort_order = EXCLUDED.sort_order,
  is_published = true;
