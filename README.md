# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/c1e15033-6285-4a38-8157-cd4e72533492

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/c1e15033-6285-4a38-8157-cd4e72533492) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## Edit site content

The Markdown files in [src/content](src/content) define the site's editorial content. Edit the YAML fields between the `---` lines for titles, lists, links, and other structured data. Use ordinary Markdown for the prose below the closing `---`.

| Content | Files |
| --- | --- |
| Site name, navigation, and page metadata | [site.md](src/content/site.md) |
| Homepage and About page | [home.md](src/content/home.md), [about.md](src/content/about.md) |
| Training modules and individual lesson pages | [curriculum.md](src/content/curriculum.md), [lessons](src/content/lessons) |
| Knowledge map and training resources | [learning-path.md](src/content/learning-path.md), [training-resources.md](src/content/training-resources.md) |
| Career levels, skills, technical tracks, and course recommendations | [software-development-path.md](src/content/software-development-path.md), [udemy-courses.md](src/content/udemy-courses.md) |
| ESI-recommended modules | [esi-modules.md](src/content/esi-modules.md), [software-development-path.md](src/content/software-development-path.md) |

For career recommendations, assign each resource to the skills it teaches in `software-development-path.md`. Use `moduleIds` for ESI modules (the source filename without `.md` in `esi-modules.md`) and `courseIds` for Udemy courses (the URL slug in `udemy-courses.md`). Selecting an IC title shows every resource assigned to its skills, once per provider. Selecting a skill shows its own recommendations. Omit either list when the skill has no matching resource from that provider.

Technical tracks have their own `moduleIds` and named `courseGroups` containing Udemy `courseIds`.

When updating an IC level, check its role and summary against rows 2–3, its skill topics against rows 23–28, and its required certification against row 31 of the `SE` worksheet. Course and module assignments are editorial recommendations. [ESI Software Engineer Career Guide](docs/ESI%20SE%20Career%20Guide%2009.17.26.xlsx)

Edit the Markdown below the front matter in `software-development-path.md` to update the SharePoint sentence on career level overviews.

To add a lesson, use the same numeric `id` in the curriculum entry and the lesson file. Set `available: true` on the curriculum entry to show its module link.

Refresh the preview after editing a file with `npm run dev` running. Run `npm run build` to validate the content and produce the updated site in `dist`.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/c1e15033-6285-4a38-8157-cd4e72533492) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
