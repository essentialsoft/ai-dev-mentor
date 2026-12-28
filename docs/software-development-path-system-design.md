# Software Development Path — high-level system design

The Software Development Path helps engineers choose what to study for an ESI career level or technical specialization. The public route `/software-development-path` offers two entry points. **Career levels** covers IC1 (Software Engineer I) through IC6 (Principal Engineer). **Technical tracks** follows Foundations into Frontend and Backend, which converge at Full-stack, with Applied AI as an optional specialization.

## Architecture

The page ships its roadmap and recommendation catalogs as static application assets. Vite validates the content when it transforms the source files. In the browser, React Router lazy-loads the page, and the current URL determines which part of the roadmap React displays.

```mermaid
flowchart TD
    Guide["ESI Software Engineer Career Guide workbook"] -->|Defines IC1 through IC6| Roadmap
    Roadmap["Roadmap Markdown"] --> Build["Vite content plugin and Zod schemas"]
    Catalogs["ESI and Udemy catalogs"] --> Build
    Build --> Bundle["Roadmap data bundled with the page"]
    Bundle --> Page["Software Development Path"]
    URL["Route and query parameters"] --> Page
    Page --> Details["Selected level, skill, or track and its training"]
    Details -->|Learner follows a link| Dest["ESI training on GitHub, Udemy, SharePoint, or access instructions"]
```

Browsing and switching selections use the bundled data. The external sites host the linked material and handle their own access requirements. [Route registration](../src/App.tsx) · [Page component](../src/pages/SoftwareDevelopmentPath.tsx)

## Career levels and training sources

The **ESI SE Career Guide 09.17.26.xlsx** workbook is the source of the six individual contributor (IC) levels and their role titles. The page reads those levels from the roadmap Markdown, where editors associate each level with skills and training recommendations. The Markdown body supplies the SharePoint guidance shown on level overviews. [Career Guide workbook](ESI%20SE%20Career%20Guide%2009.17.26.xlsx) · [Roadmap Markdown](../src/content/software-development-path.md)

Each career level button displays its IC number and the role title from the workbook’s `SE` sheet (cells `B2:G2`).

| IC level | Role title |
| --- | --- |
| IC1 | Software Engineer I |
| IC2 | Software Engineer II |
| IC3 | Senior Software Engineer |
| IC4 | Staff Engineer |
| IC5 | Senior Staff Engineer |
| IC6 | Principal Engineer |

The page presents two sets of training recommendations under the shared heading **ESI-recommended training**. The badge on each card identifies which set it belongs to.

| Recommendation set | Source and mapping | What the learner sees |
| --- | --- | --- |
| **ESI-recommended modules** | These match ESI’s training modules. The roadmap uses `moduleIds` to assign them to career levels and technical tracks. Each ID is the filename stem of a module in the [ESI training content repository](https://github.com/essentialsoft/ai-training-content/tree/main/content). | A filled **ESI module** badge, the module title, and its description. The title opens the module’s Markdown file on GitHub. |
| **Newly recommended Udemy courses** | These are additional course recommendations from [Udemy](https://udemy.com/). The roadmap uses `courseIds` to assign them to levels, individual skills, and course groups within tracks. Each ID is a Udemy course URL slug. | An outlined **In review** badge, **Udemy ·** followed by the course duration, the course title, and its learning focus. The title opens the course on Udemy. |

The local catalogs supply each card’s details. The page assigns the badge by catalog, so every Udemy recommendation currently displays **In review**. [ESI module catalog](../src/content/esi-modules.md) · [Udemy course catalog](../src/content/udemy-courses.md) · [Resource card implementation](../src/pages/SoftwareDevelopmentPath.tsx)

The Vite plugin parses YAML front matter, validates its structure with Zod, and renders the Markdown body with raw HTML disabled. It also resolves every recommendation ID against the appropriate local catalog. An unknown ID fails the build and identifies the missing reference. External destination availability is outside this check. [Content plugin](../vite.content.ts) · [Content schemas](../src/lib/content-schema.ts)

## Views and selection

Both views use a shared detail panel. What it displays depends on the selection.

| Selection | Detail panel |
| --- | --- |
| Career level | Role and focus, SharePoint guidance, and the level’s ESI modules and Udemy courses. |
| Skill within a level | Skill title, study topics, and the Udemy courses assigned to that skill. |
| Technical track | Track title and topics, ESI modules, and Udemy courses grouped by subject. |

Empty recommendation groups are hidden. Udemy access instructions appear when the selection includes a Udemy course. On wide screens the career view shows skills for every level. On smaller screens it shows the active level’s skills. Both diagrams use buttons with a pressed state, and the detail panel announces selection changes to assistive technology. [View components](../src/pages/SoftwareDevelopmentPath.tsx) · [Responsive diagram styles](../src/pages/SoftwareDevelopmentPath.css)

### Shareable links

| Example URL | Result |
| --- | --- |
| `/software-development-path` | Opens the first career level, currently IC1. |
| `/software-development-path?level=ic1&skill=programming` | Opens the **Programming basics** skill within IC1. |
| `/software-development-path?view=tracks&track=backend` | Opens the **Backend** technical track. |

Only `view=tracks` selects the technical view. An unknown level falls back to the first level, an unknown skill shows the active level overview, and an unknown track falls back to Foundations. Selecting a level clears the skill. Switching tabs preserves the other tab’s selection. Each interaction updates the current browser history entry, so refreshing or sharing the resulting URL restores the selection.

## Maintaining the design

For content changes, edit the roadmap or catalog, then run `npm run build` from the repository root to validate the references and generate the site in `dist/`. Use `npm run dev` to inspect the affected selection. [Authoring guide](../README.md)

Career levels and skills render from the roadmap in their declared order. The technical diagram encodes a specific branching layout, and the schema names its five track keys. Adding another technical track therefore requires coordinated edits to the roadmap, schema, and diagram. Keep existing IDs stable when renaming labels so shared URLs and catalog references continue to resolve.
