# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, all confirmed by the owner:

- Recruiters and hiring managers for data roles (Engenharia de Dados, Analytics Engineering, Análise de Dados). They decide fast and should leave toward the CV, GitHub or LinkedIn.
- Offices and companies with manual processes (law firms, operations teams). They want automation and applied AI and should leave toward a conversation.
- Technical reviewers who open the repositories to judge quality (dbt tests, Airflow, test counts, idempotent runs) before deciding.

## Product Purpose

Personal portfolio of Pedro Paulo Lopes Alves, Porto Velho, RO. It shows the work and the career so a visitor can trust him with data pipelines and with automation and AI in real operations. Success: a visitor opens the CV, a repository, LinkedIn, e-mail or Discord.

## Positioning

Data engineering foundations (ELT, dimensional modelling, dbt, Airflow, tested pipelines) applied to operations that run daily, including AI with human review. Two real contexts back it up: marketing APIs (Meta Ads, Google Ads) at TraQ! and geospatial data at CENSIPAM. The title moves from "Engenheiro de Dados" to a Dados + Automação e IA position; the site no longer says "Aberto a oportunidades".

## Operating Context

Static site: plain HTML, CSS and JavaScript, no build step, deployed to pedropaulo.dev.br (Vercel appears in the stack list). pt-BR. Git repository on branch main. Header carries a CV link and a light/dark toggle (dark default, saved in localStorage). Contact opens a Gmail composer from JS, with a mailto: fallback; Discord copies the handle p.paulo.

## Capabilities and Constraints

- Stays plain static HTML/CSS/JS. No framework, no build.
- Preserved: domain and canonical URL, GitHub / LinkedIn / Discord / CV links, the light and dark themes, the six project cards and their covers in `assets/` (4 data projects, 2 web projects), the project facts (6 tickers, 49 dbt tests, 11 dbt models, 110 dbt tests, 985 Python tests, 24 CSVs, 433.424 rows, 129 tests, 47.399 matches).
- Replaced: the hero illustration `assets/icon-hero.webp` is dropped; only `assets/pedro-icon.webp` stays as Pedro's image.
- Career data follows the LinkedIn PDF (`Profile.pdf`, dated 2026-12-02): Maldonado Advogados, Analista de Processos, Automação e IA, since Nov 2026; TraQ! Analista de Integrações & Dados, Feb–Apr 2026; TraQ! Estágio em Tecnologia, Nov 2024–Feb 2026; CENSIPAM Estagiário de Desenvolvimento WebGIS, Mar 2023–Jul 2024; Brasil Digital Estagiário de Suporte Técnico, Oct 2022–May 2023; Sistemas de Informação, Faculdade Sapiens, Aug 2022–Dec 2026.
- Maldonado Advogados appears only as the latest entry on the timeline, with a short summary. No client data, no case page, no detail of DJEN content.
- The e-mail on the site (paulopedro.dev@gmail.com) stays. The PDF lists a different address; do not change it without being told.
- Undecided: whether the PDF's certification list (Fundamentos de Engenharia de Dados, Curso de Python 3 do básico ao avançado) replaces or joins the site's five certifications. Check the dates before publishing. The PDF has no dates for them.

## Brand Commitments

Name "Pedro Paulo Lopes Alves". Portuguese (pt-BR) copy, first person, direct. Keep the numbers that already appear in project cards.

Visual preference, chosen by the owner on 2026-12-02 after three direction rounds: the category standard (dark developer portfolio) played straight, in the Gruvbox palette, with Linear and Vercel as the craft bar. Convention is the commitment; no themed concept or smuggled quirk.

## Evidence on Hand

- Six project cards with covers and GitHub links (`index.html`, `assets/project-*.webp`), one live dashboard (Streamlit) and two live web projects.
- CV at `assets/cv-pedro-paulo.pdf`: a generalist (Dados, Automação e IA) version generated 2026-12-02 from `.impeccable/cv/cv.html` via Chrome print-to-pdf. The owner tailors a CV per job; this is the default one on the site.
- LinkedIn PDF export with the full career record.
- No testimonials, no client names beyond employers, no usage numbers. Do not invent any.

## Product Principles

1. Proof before adjectives: show the number, the repository or the test count.
2. Data first, automation and AI second: the engineering base is what makes the automation trustworthy.
3. Human review is part of the story: AI proposes, a person checks.
4. Never expose client data; employer names only where already public on LinkedIn.
5. One page, fast to scan, every link a visitor needs within reach.

## Accessibility & Inclusion

Keep the existing skip link, visible focus, semantic landmarks, and `prefers-reduced-motion` respect. Contrast must hold in both themes.
