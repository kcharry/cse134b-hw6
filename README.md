# CSE 134B Homework 6

## Build and Preview

This project uses Astro to generate a static website.

**Node.js version:** 26.15.0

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
- [Form](https://cse134b-portfolio-capstone.netlify.app/form/)
- [Work](https://cse134b-portfolio-capstone.netlify.app/work/)

## Part 2: Content Collections

Project entries are stored as Markdown files in `src/content/projects/`. The collection is configured in `src/content.config.ts`, which defines the schema for each project entry.

The Work index is generated from the project collection, and individual project detail pages are generated dynamically using the project slugs.

To test adding a new entry:

1. Add a new Markdown file to `src/content/projects/`.
2. Include the required frontmatter fields: `title`, `summary`, `role`, and `context`.
3. Rebuild the site using `npm run build`.
4. Check that the new project appears on the Work index and that its detail page is generated.

Deployed pages to check after adding an entry:

- [Work index](https://cse134b-portfolio-capstone.netlify.app/work/)
- [New project detail page](https://cse134b-portfolio-capstone.netlify.app/work/autumn-moon-festival/)

## Part 4: Technical Interview

### Question 1
My site is a personal portfolio for people interested in learning more about me, my background, and my interests. One task a visitor might have is exploring my About page, learning about my love for cats, and discovering fun cat facts through the interactive component.

Starting at my [homepage](https://cse134b-portfolio-capstone.netlify.app/), visitors can use the navigation bar to select **About** and explore my interests. On that page, they can interact with the Cat Facts component to discover random facts and toggle between compact and expanded views.

I placed the component near my Hobbies and Photo Gallery sections because it fits naturally with my personal interests and adds an interactive element to the page.

The shared navigation and footer are defined in `src/components/Nav.astro` and `src/components/Footer.astro`. Page content is defined in `src/pages/index.astro` and `src/pages/about.astro`, while the component's functionality is implemented in `public/cat-facts.js`.

At build time, Astro generates static HTML pages and copies public assets into the `dist/` directory. In the browser, JavaScript registers the custom element and handles visitor interactions. When the visitor clicks the button, it fetches a random cat fact from the Cat Facts API and displays it without reloading the page.

### Question 2
I tested the component on my deployed site by navigating to the About page and interacting with the Cat Facts widget. When the request succeeded, a random cat fact was fetched from the Cat Facts API and displayed without reloading the page. When I blocked the API request, the component displayed an error message and allowed me to retry. After unblocking the request and retrying, a new cat fact loaded successfully and the error message disappeared.

With JavaScript disabled, visitors could still read the static page content and navigate between pages. The `<noscript>` fallback also explains that JavaScript is required for the interactive cat facts feature.

The request, loading, success, and error handling are implemented in `public/cat-facts.js`. The `<cat-facts>` element, surrounding toggle control, script reference, and `<noscript>` fallback are included in `src/pages/about.astro`.

### Question 4
I would make adding projects easier by providing a consistent Markdown template and clearly defining the required fields. This would allow teammates to add projects without needing to understand Astro or modify the page templates.

I would keep project entries in src/content/projects/ and define the required fields, such as title and summary, in src/content.config.ts using a schema. Astro would validate each entry during the build and report errors if required information is missing or incorrectly formatted. The existing src/layouts/ProjectLayout.astro and src/pages/work/[slug].astro would automatically generate consistent project detail pages from the new entries.

This would make the collection easier to maintain because teammates would only need to create a Markdown file rather than modify multiple source files. One tradeoff is that stricter validation could cause a build to fail if an entry is incomplete. I would test this by adding a valid Markdown entry and checking that it appears on the Work page and has its own detail page. I would also test entries with missing or invalid fields to verify that Astro catches the errors.

### Question 5
![alt text](image.png)
![alt text](image-1.png)

ChatGPT said that my ProjectLayout.astro is already maintainable because it uses reusable Nav and Footer components, avoiding duplicated markup across pages. It did recommended adding a type and default value for the title prop to make the layout's expected input clearer, provide a fallback, and improve editor support.

I would adopt the suggestion but slightly change it. I would add a Props interface to explicitly define the expected type of the title. However, I would only provide a default value if a missing title is an acceptable scenario. Otherwise, keeping it required would help catch mistakes rather than hide them.

Before making the change, I would test the layout with a normal title and verify that it appears correctly in the browser tab. I would also run npx astro check to verify the prop typing and ensure the navigation, footer, and page content still render correctly.

## Extra Credit

[Project Explorer SPA](https://cse134b-portfolio-capstone.netlify.app/work/)

The Project Explorer allows users to filter projects by topic without reloading the page. When the filter form is submitted, `project-explorer.js` prevents the default form submission, displays a loading message, and sends a POST request to `https://api.oq-134b.site/validate-inputs` with a JSON body containing the selected topic and a `Content-Type: application/json` header.

The script checks the response status, parses the returned JSON, and uses the validated topic from `data.inputs.topic` to filter the project cards. It also updates the URL query parameter so filtered views can be shared or restored after refreshing the page. The `popstate` event listener restores the previous filter when users navigate with the browser's Back and Forward buttons.

If `event.preventDefault()` were removed, the browser would perform the form's default submission and navigate or reload the page instead of allowing the JavaScript to handle the filtering flow dynamically.