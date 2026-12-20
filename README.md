# iBot IITM website

Static website for the IIT Madras iBot robotics club. Pages use Jekyll-compatible Liquid templates. Eleventy provides the local Node build used in this workspace.

## Run locally

```sh
npm install
npm run dev
```

Build to `_site/` with `npm run build`. Generated output, dependencies, and Jekyll cache are ignored by Git.

## Where to edit

- Main pages: `index.html`, `projects.html`, `team.html`, `achievements.html`, `events.html`
- Blog posts and articles: `_posts/`, `_articles/`; indexes in `blog/` and `articles/`
- Event and team content: `_data/`
- Shared layout and navigation: `_layouts/`, `_includes/`
- Styles and behavior: `css/`, `js/`
- Photos and logos: `assets/images/`

The site-wide light/dark control is in `_includes/header.html`; its theme colors live in `css/ibot-editorial.css` and its saved preference is handled in `js/main.js`.

Keep content in the existing data files and reuse the photographs already in `assets/images`. Avoid editing generated `_site/` or `docs/` output.

## Deployment

GitHub Actions currently builds with Jekyll on pushes to `new-branch` and on manual runs. Eleventy is the local development build. Keep the Jekyll config and workflow aligned with any future deployment changes.

## Design notes

See [REDESIGN_AUDIT.md](REDESIGN_AUDIT.md) for the audit and visual system.
