# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary (owner):** a Brazilian personal trainer who runs their own practice, in person and online. Uses these tools on an iPhone and in the claude.ai app, between sessions, to manage students and publish content.
- **Content audience:** Instagram followers and prospective students in Brazil (Portuguese). Four groups: hypertrophy and aesthetics, fat loss and health, pain and rehabilitation, performance and sport. They scroll on a phone, mostly in portrait, and decide in a second whether to stop on a post.

## Product Purpose
- **GrowthHub** (`index.html`) is the trainer's student-management web app: profiles, IronPlan (training plans), NutriPlan (meal plans) and a schedule. Data stays on the device.
- **Posologia, the carousel generator** (`gerador/index.html`, published as a claude.ai artifact; logo in `gerador/marca/`) turns a topic into a ready-to-post Instagram carousel (1080×1350 PNG slides plus caption). Claude writes the copy; the trainer edits and downloads.
- **Success:** posts that followers recognise as this trainer's at a glance in the feed, that build authority, and that bring in students. They must not read as generic fitness-template content.

## Positioning
- **Evidence-based training:** decisions rest on studies, not fads.
- **Training and nutrition together:** one plan covers both (IronPlan + NutriPlan in GrowthHub).

These two are the claims content can lean on. The carousel generator should make the evidence visible (real study references) rather than assert it.

## Operating Context
- Instagram feed and carousel (4:5 portrait), seen in a 3-column profile grid and full-screen when swiped.
- The trainer works from an iPhone; tools run as claude.ai artifacts or as a PWA (GrowthHub at yuritmz.github.io/GrowthHub).
- Claude (via the artifact `sample` capability) writes slide copy, and the page searches PubMed through the viewer's connector (artifact `mcp` capability).

## Capabilities and Constraints
- Carousel generator: single HTML file, canvas-rendered slides, six post styles (bula, estudo da semana, laudo, rótulo nutricional, caixinha de perguntas, ficha de treino) picked per topic, localStorage persistence, Claude generation and downloads work only inside claude.ai.
- **Identity:**
  - The brand's display name is "Yuri Tomaz" (the trainer's personal name). It is the default and stays user-editable.
  - The Instagram @ is `@yuri.tomazz` (fixed). It is the default and stays user-editable.
- No logo exists yet.

## Brand Commitments
- The brand is the trainer's personal name, not a company name.
- Language: Brazilian Portuguese, direct and educational. No exaggerated promises and no invented numbers.

## Evidence on Hand
- No testimonials, student results, photos or logo have been supplied. Do not fabricate any of them.
- Study references must be real and verifiable (for example, from PubMed); never invent citations.

## Product Principles
1. Show the evidence: every claim a post makes should be traceable to a real source.
2. Recognisable before readable: the trainer's identity must read in a feed thumbnail.
3. One plan, body and plate: training and nutrition appear as one system, not as two separate topics.
4. Speak to the person, not the category: four audiences with different goals, one consistent voice.

## Accessibility & Inclusion
Text on slides must stay legible on a phone thumbnail and in full-screen. Keep contrast at a minimum of 4.5:1 for body text.
