/*
# Complete portfolio skill and project content

This migration fills the remaining supplied technical details in the existing portfolio records without removing or renaming any data.

1. Modified data
- Adds `Grad-CAM` and `Mel-Spectrogram` to the active tools and technologies skill group.
- Adds `Demucs` to the featured RVC project technology tags.
- Adds `Node.js` to the Educational Website technology tags.

2. Security
- Uses the existing public-content policies and does not change access permissions.
- No new table or privilege is introduced.

3. Important notes
- The updates are idempotent and target stable category/title values.
- No model accuracy, repository URL, live demo URL, or other unverified claim is added.
*/

INSERT INTO public.portfolio_skills (category, name, sort_order)
VALUES
  ('Tools and Technologies', 'Grad-CAM', 4),
  ('Tools and Technologies', 'Mel-Spectrogram', 5)
ON CONFLICT (category, name) DO UPDATE SET
  sort_order = EXCLUDED.sort_order,
  is_active = true;

UPDATE public.portfolio_projects
SET tags = ARRAY['Python', 'PyTorch', 'MobileNetV2', 'CNN', 'Flask', 'Demucs']
WHERE title = 'RVC Voice Forensic Dashboard';

UPDATE public.portfolio_projects
SET tags = ARRAY['JavaScript', 'Node.js', 'HTML', 'CSS']
WHERE title = 'Educational Website';
