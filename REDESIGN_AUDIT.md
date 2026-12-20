# iBot site redesign — audit and direction

## Stage 1: current state

- **Architecture:** Static multi-page site with Jekyll/Liquid front matter, includes, layouts, collections, and YAML data. The package also contains an Eleventy 3 setup, so build ownership is ambiguous. Keep the current page URLs and Liquid-driven content intact during this visual pass.
- **Pages and routes:** Home (`/`), Projects (`/projects/`), Team (`/team/`), Achievements (`/achievements/`), Blog (`/blog/` plus post pages), Events (`/events/`), Articles, event microsites, and a 404 page. Shared header, footer, default layout, and global/page-specific styles.
- **Assets:** Useful project photographs, event photos, team portraits, historical achievement images, club logos, and a short project reel. The unreferenced `your-background_files` web scrape and the obsolete homepage backup were removed during cleanup.
- **Functionality:** Shared responsive navigation; project accordions and team modals; team member data, carousel, and project-team modal; YAML-fed achievement and event listings; blog/article collections and post pages; footer email/social links; scroll-to-top control; reward-rush and recruitment microsites. Preserve these behaviors and links.
- **Responsive behavior:** Page CSS includes breakpoints, but the project and team pages depend on dense, image-heavy card grids and custom carousel behavior. The home page has a separate layout. Verify these specifically after the shared style pass.
- **Visual problems:** The global layer combines black backgrounds, red accents, blue/purple glow, animated grid overlays, gradient headings, heavy uppercase, and several external font families. The header/footer repeat blur, shadows, rounded boxes, and gradients. Inner pages have different style systems and inconsistent spacing. Blog and article pages still use Material Design Lite class names without the library being loaded. Much of the copy relies on broad promotional claims; homepage metrics and some current-project descriptions have no visible evidence/source in the repo.
- **Risk areas:** The repo has pre-existing modifications in `Gemfile`, `_includes/head.html`, `_includes/header.html`, `css/modern-base.css`, `index.html`, and `projects.html`, plus untracked site/build assets. Those are treated as user work and retained. The root config says Jekyll, while `package.json` says Eleventy; avoid changing build configuration as part of this design pass.

## Stage 2: creative directions considered

1. **Workshop journal:** Warm bone paper, dark brown/ink, faded safety orange; serif-led headings, candid photos, annotated diagrams, irregular editorial spreads. Strong student culture and human warmth; risks becoming too nostalgic and soft for technical work.
2. **Lab archive (chosen):** Chalk-white and cool stone surfaces, near-black ink, graphite rules, oxide red; a characterful serif display face paired with a clear humanist sans and compact mono metadata. Asymmetric but disciplined grids; real project and event photography treated as evidence. Credible, readable, and distinct from startup/futurist conventions while fitting a research-and-build club.
3. **Competition field log:** Deep forest/charcoal, warm white, signal yellow; condensed sans display, mono labels, large event imagery, numbered logs and timeline structures. Energetic and direct; risks making every page feel like a competition recap and weakening evergreen discovery.

Reference principles drawn from the Stanford BDML identity guide and the University of Toronto RSX student team redesign: let the institution/community context remain legible, use a consistent type and layout system, and make robotics legible without leaning on stock space or robot motifs. Editorial grid guidance also supports controlled asymmetry and clear image/text spans.

## Stage 3: chosen design system

- **Typography:** `Newsreader` for display and section titles (serif, editorial, 400–600); `IBM Plex Sans` for body/navigation (400–600); `IBM Plex Mono` for dates, categories, and small technical labels (400–500). Display 56–80 px fluid, H2 36–48 px, H3 24–30 px, body 16–18 px with 1.6 line height, labels 11–13 px with modest tracking. Paragraph width 58–68 characters.
- **Palette:** `--paper: #F3F1EA`; `--paper-2: #E9E6DD`; `--ink: #171A18`; `--muted: #62665F`; `--rule: #C9C9BF`; `--accent: #A63D2F` (oxide); `--accent-hover: #812D24`; `--white: #FFFDF8`; success `#32634A`. Keep red for active/important actions and fine rules rather than large glowing fields. Links have visible underlines/focus states.
- **Layout:** 1240 px maximum content width; 12-column desktop grid; 24 px desktop gutters, 16 px mobile gutters; 8 px spacing base; section spacing 72–112 px desktop and 48–64 px mobile. Image ratios are chosen by content (hero landscape, build 4:3, portrait 4:5, editorial cover 3:2) and use object-position where needed.
- **Breakpoints:** 960 px for tablet grid reduction; 640 px for single-column/mobile navigation. Avoid horizontal overflow and keep controls touch-sized.
- **Components:** Square or 2 px corners; fine borders; no glass or persistent shadows. Buttons are compact, high-contrast, and rectangular. Project previews lead with images and useful descriptors; achievement records lead with year and result; profiles use actual portraits with names/roles readable without hover; event records use date-first editorial rows; blog cards use title/date/excerpt hierarchy; footer foregrounds practical contact and navigation.

## Implementation sequence

Homepage is the benchmark, followed by shared navigation/footer and the five named content areas. Retain all route destinations, data loops, project accordion/modal hooks, team controls, event links, blog links, and contact paths. Remove only unsupported presentation claims or replace them with existing factual copy. Check rendered output at desktop, tablet, and mobile when the local build/server supports the existing templates.
