# Project memory

## Product intent & audience

- Single-page responsive portfolio for a CS undergraduate at University of Technology Sarawak (UTS), Malaysia, expected graduation 2027, CGPA 3.29/4.00.
- Primary audience: recruiters and hiring managers; goal is securing internships in software dev, web dev, AI/ML, and software quality testing.
- Content sections: Hero (name, "Computer Science Undergraduate | Aspiring Software Developer", intro, View My Projects + Download Resume buttons, GitHub link, portrait), About Me, Technical Skills, Projects, Education/Experience, Contact.
- Skills grouped by category (Python/Java/C++; HTML/CSS/JavaScript; PyTorch/CNN/MobileNetV2; GitHub/VS Code/Flask) — no invented proficiency levels.
- Featured project: RVC Voice Forensic Dashboard — binary classification of real vs AI-generated (RVC) singing voices using mel-spectrograms, CNN with MobileNetV2, audio upload/analysis, Grad-CAM.
- Placeholder personal info used where name/photo not supplied (initials-based portrait placeholder).

## Brand personality & voice

- Motivated, practical, learning-oriented; concise and professional tone throughout, written for recruiters.

## Visual design & UX direction

- Modern tech aesthetic: dark navy base, white text, subtle blue accents.
- Minimalist layout, generous spacing, rounded project cards, modern top navigation bar.
- Professional typography; smooth scrolling with subtle animations only — avoid excessive motion/effects.
- Responsive across desktop/mobile with mobile navigation menu.
- Resume button triggers a client-side text-file download; no external resume file.

## Decisions, constraints & rationale

- Built as a single-page portfolio in the existing vite-react starter (previously blank); uses Tailwind, React hooks, lucide-react icons per `.bolt/prompt` — no extra UI/icon packages added.
- Imports use the `@/` path alias.
- Design and interaction choices kept intentionally restrained to maintain recruiter-facing professionalism.
- Build and type checks pass; one previously unused strengths list in About converted into a visible strengths row.

## Open questions & assumptions

- Real name and portrait photo pending — placeholders (initials) currently in use.
- Only one project (RVC Voice Forensic Dashboard) fully specified so far; more projects may follow.
- GitHub URL and actual resume file not yet provided; current GitHub link/resume content may need real values.
- Contact section details (email, LinkedIn) not yet confirmed.