# CSE 134B Homework 6

## Build and Preview

This project uses Astro to generate a static website.

Install dependencies:

```bash
npm install
```

Build the site:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Part 1: Shared Components

The website uses shared Astro components to keep the navigation and footer consistent across pages:

- `src/components/Nav.astro`
- `src/components/Footer.astro`

These components are reused across the Home, About, Form, and Work pages. Editing either shared component and rebuilding the site updates all pages that use it.

Deployed pages to check after editing a shared component:

- [Home](https://cse134b-portfolio-capstone.netlify.app/)
- [About](https://cse134b-portfolio-capstone.netlify.app/about/)
- [Form](https://cse134b-portfolio-capstone.netlify.app/work/)
- [Work](https://cse134b-portfolio-capstone.netlify.app/form/)

## Part 2: Content Collections

Project entries are stored as Markdown files in `src/content/projects/`. The collection is configured in `src/content.config.ts`, which defines the schema for each project entry.

The Work index is generated from the project collection, and individual project detail pages are generated dynamically using the project slugs.

To test adding a new entry:

1. Add a new Markdown file to `src/content/projects/`.
2. Include the required frontmatter fields: `title`, `summary`, `role`, and `context`.
3. Rebuild the site using `npm run build`.
4. Check that the new project appears on the Work index and that its detail page is generated.

Deployed pages to check after adding an entry:

- [Work index](Dhttps://cse134b-portfolio-capstone.netlify.app/work/)
- [New project detail page](https://cse134b-portfolio-capstone.netlify.app/work/autumn-moon-festival/)