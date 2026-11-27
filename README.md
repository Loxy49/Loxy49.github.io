# Loxy web
Astro + TypeScript + Svelte. Content is written in Markdown.

    npm install
    npm run dev      # open http://localhost:4321
    npm run build    # output in dist/

## Add a project
Create `src/content/projects/my-project.md` (the file name becomes the URL: `/projects/my-project/`).
The block between the `---` lines holds the data (title, tags, images, links). Below it, write the
case study in plain Markdown (`## The idea`, lists, links, images...).
Copy an existing file such as `nada.md` as a starting point. Put images in `public/images/projects/`.

## Edit your profile
Name, email, GitHub, LinkedIn, resume link, experience, and education live in `src/data/profile.ts`.

## Add coursework
Create a file in `src/content/coursework/`, same idea (see `uas-ppb.md`).

Deploys automatically via GitHub Actions (Settings > Pages > Source: GitHub Actions).
