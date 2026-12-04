/*
# Create portfolio content and contact storage

This migration creates the public content model for the personal portfolio and a private inbox for messages submitted by visitors. The portfolio does not have a sign-in screen, so published portfolio content is intentionally readable by both anonymous and signed-in visitors. Contact messages are write-only from the browser and are not exposed for public reading.

1. New tables
- `portfolio_profile` stores the single public profile record: name, headline, biography, education, contact details, and resume text.
- `portfolio_skills` stores grouped technical skills with display order and active state.
- `portfolio_projects` stores project cards, tags, highlights, display order, and publication state.
- `contact_messages` stores visitor name, email, message, and submission time for private follow-up.

2. Security
- Row Level Security is enabled on every new table.
- Anonymous and authenticated visitors can read only published/active portfolio content.
- Anonymous and authenticated visitors can submit contact messages, but cannot read, update, or delete them from the browser.
- Portfolio content writes are disabled through the public Data API; future editing should use an authenticated admin flow or a trusted server-side process.
- Grants are limited to the operations each public flow needs.

3. Seed content
- Adds the current profile details supplied for Tchong Hui.
- Adds the portfolio skills and the two described projects.
- Inserts are idempotent and can safely run again without creating duplicate content.

4. Important notes
- This is a single-tenant portfolio schema with no user ownership columns because the app has no sign-in flow.
- Contact messages are constrained at the database boundary to keep submissions within expected lengths.
*/

CREATE TABLE IF NOT EXISTS public.portfolio_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  full_name text NOT NULL,
  headline text NOT NULL,
  bio text NOT NULL,
  email text NOT NULL,
  phone text,
  location text,
  degree text NOT NULL,
  university text NOT NULL,
  expected_graduation smallint NOT NULL,
  cgpa numeric(3,2) NOT NULL,
  github_url text,
  resume_text text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.portfolio_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  name text NOT NULL,
  sort_order smallint NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  UNIQUE (category, name)
);

CREATE TABLE IF NOT EXISTS public.portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_number text NOT NULL,
  title text NOT NULL UNIQUE,
  category text NOT NULL,
  description text NOT NULL,
  tags text[] NOT NULL DEFAULT '{}',
  highlights text[] NOT NULL DEFAULT '{}',
  featured boolean NOT NULL DEFAULT false,
  sort_order smallint NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(trim(email)) BETWEEN 3 AND 254 AND position('@' IN email) > 1),
  message text NOT NULL CHECK (char_length(trim(message)) BETWEEN 1 AND 4000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.portfolio_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.portfolio_profile TO anon, authenticated;
GRANT SELECT ON public.portfolio_skills TO anon, authenticated;
GRANT SELECT ON public.portfolio_projects TO anon, authenticated;
GRANT INSERT ON public.contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read portfolio profile" ON public.portfolio_profile;
CREATE POLICY "Public can read portfolio profile"
ON public.portfolio_profile FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public cannot create portfolio profiles" ON public.portfolio_profile;
CREATE POLICY "Public cannot create portfolio profiles"
ON public.portfolio_profile FOR INSERT
TO anon, authenticated
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot edit portfolio profiles" ON public.portfolio_profile;
CREATE POLICY "Public cannot edit portfolio profiles"
ON public.portfolio_profile FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete portfolio profiles" ON public.portfolio_profile;
CREATE POLICY "Public cannot delete portfolio profiles"
ON public.portfolio_profile FOR DELETE
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public can read active skills" ON public.portfolio_skills;
CREATE POLICY "Public can read active skills"
ON public.portfolio_skills FOR SELECT
TO anon, authenticated
USING (is_active = true);

DROP POLICY IF EXISTS "Public cannot create skills" ON public.portfolio_skills;
CREATE POLICY "Public cannot create skills"
ON public.portfolio_skills FOR INSERT
TO anon, authenticated
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot edit skills" ON public.portfolio_skills;
CREATE POLICY "Public cannot edit skills"
ON public.portfolio_skills FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete skills" ON public.portfolio_skills;
CREATE POLICY "Public cannot delete skills"
ON public.portfolio_skills FOR DELETE
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public can read published projects" ON public.portfolio_projects;
CREATE POLICY "Public can read published projects"
ON public.portfolio_projects FOR SELECT
TO anon, authenticated
USING (is_published = true);

DROP POLICY IF EXISTS "Public cannot create projects" ON public.portfolio_projects;
CREATE POLICY "Public cannot create projects"
ON public.portfolio_projects FOR INSERT
TO anon, authenticated
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot edit projects" ON public.portfolio_projects;
CREATE POLICY "Public cannot edit projects"
ON public.portfolio_projects FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete projects" ON public.portfolio_projects;
CREATE POLICY "Public cannot delete projects"
ON public.portfolio_projects FOR DELETE
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public cannot read contact messages" ON public.contact_messages;
CREATE POLICY "Public cannot read contact messages"
ON public.contact_messages FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public can submit contact messages" ON public.contact_messages;
CREATE POLICY "Public can submit contact messages"
ON public.contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot edit contact messages" ON public.contact_messages;
CREATE POLICY "Public cannot edit contact messages"
ON public.contact_messages FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete contact messages" ON public.contact_messages;
CREATE POLICY "Public cannot delete contact messages"
ON public.contact_messages FOR DELETE
TO anon, authenticated
USING (false);

INSERT INTO public.portfolio_profile (
  slug,
  full_name,
  headline,
  bio,
  email,
  phone,
  location,
  degree,
  university,
  expected_graduation,
  cgpa,
  github_url,
  resume_text
)
VALUES (
  'main',
  'Tchong Hui',
  'Computer Science Undergraduate | Aspiring Software Developer',
  'I am a Computer Science undergraduate at the University of Technology Sarawak with an interest in Software Development, Web Development, and Artificial Intelligence. I enjoy learning new technologies and building practical solutions through programming and software development.',
  'huitchong06@gmail.com',
  '+60 16 390 5686',
  'Kuching, Sarawak',
  'Bachelor of Computer Science',
  'University of Technology Sarawak',
  2027,
  3.29,
  'https://github.com/',
  'TCHONG HUI\nComputer Science Undergraduate\n\nUniversity of Technology Sarawak (UTS)\nExpected graduation: 2027 | CGPA: 3.29 / 4.00\n\nCareer interests\nSoftware Development, Web Development, Artificial Intelligence, Machine Learning, Software Quality Testing\n\nTechnical skills\nPython, Java, C++, HTML, CSS, JavaScript, PyTorch, CNN, MobileNetV2, GitHub, VS Code, Flask'
)
ON CONFLICT (slug) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  headline = EXCLUDED.headline,
  bio = EXCLUDED.bio,
  email = EXCLUDED.email,
  phone = EXCLUDED.phone,
  location = EXCLUDED.location,
  degree = EXCLUDED.degree,
  university = EXCLUDED.university,
  expected_graduation = EXCLUDED.expected_graduation,
  cgpa = EXCLUDED.cgpa,
  github_url = EXCLUDED.github_url,
  resume_text = EXCLUDED.resume_text,
  updated_at = now();

INSERT INTO public.portfolio_skills (category, name, sort_order)
VALUES
  ('Programming', 'Python', 1),
  ('Programming', 'Java', 2),
  ('Programming', 'C++', 3),
  ('Web Development', 'HTML', 1),
  ('Web Development', 'CSS', 2),
  ('Web Development', 'JavaScript', 3),
  ('AI / Machine Learning', 'PyTorch', 1),
  ('AI / Machine Learning', 'Convolutional Neural Networks', 2),
  ('AI / Machine Learning', 'MobileNetV2', 3),
  ('Tools and Technologies', 'GitHub', 1),
  ('Tools and Technologies', 'Visual Studio Code', 2),
  ('Tools and Technologies', 'Flask', 3)
ON CONFLICT (category, name) DO UPDATE SET
  sort_order = EXCLUDED.sort_order,
  is_active = true;

INSERT INTO public.portfolio_projects (
  project_number,
  title,
  category,
  description,
  tags,
  highlights,
  featured,
  sort_order
)
VALUES
  (
    '01',
    'RVC Voice Forensic Dashboard',
    'Deep learning · Final year project',
    'A web-based forensic system that classifies real human singing voices and AI-generated RVC singing voices.',
    ARRAY['Python', 'PyTorch', 'MobileNetV2', 'Flask'],
    ARRAY['Binary classification of real and fake singing voices', 'Mel-spectrogram preprocessing and CNN modelling', 'Audio upload, analysis, and Grad-CAM visualisation'],
    true,
    1
  ),
  (
    '02',
    'Educational Website',
    'Web design · Group project',
    'A responsive learning platform concept created to make study resources and online course discovery feel simpler.',
    ARRAY['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    ARRAY['Responsive interface for undergraduate students', 'Clear navigation for learning resources and online courses', 'Focused on a friendly, accessible study experience'],
    false,
    2
  )
ON CONFLICT (title) DO UPDATE SET
  project_number = EXCLUDED.project_number,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  tags = EXCLUDED.tags,
  highlights = EXCLUDED.highlights,
  featured = EXCLUDED.featured,
  sort_order = EXCLUDED.sort_order,
  is_published = true;
