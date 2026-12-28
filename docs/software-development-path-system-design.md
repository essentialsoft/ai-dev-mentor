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

The **ESI SE Career Guide 09.17.26.xlsx** workbook defines the individual contributor (IC) roles, their scope, and their required certifications. The page reads these from the roadmap Markdown. Editors use the six functional capabilities in `SE!B23:G28` to select practice topics covering code quality, design, delivery, production ownership, AI fluency, and communication at each level. The training catalogs supply recommendations for practicing those skills. [Career Guide workbook](ESI%20SE%20Career%20Guide%2009.17.26.xlsx) · [Roadmap Markdown](../src/content/software-development-path.md)

Each level button displays its IC number and role title (`SE!B2:G2`). Selecting it shows the scope of the role (`B3:G3`) and its required certification (`B31:G31`) above the recommended resources. For example, the IC1 overview lists AWS Cloud Practitioner as the required credential. Its AWS AI Practitioner module is supplemental training.

| IC level | Role title | Scope | Required certification |
| --- | --- | --- | --- |
| IC1 | Software Engineer I | Delivers scoped work with guidance | AWS Cloud Practitioner by the end of the first year |
| IC2 | Software Engineer II | Delivers features independently | AWS Cloud Practitioner |
| IC3 | Senior Software Engineer | Leads design and delivery of complex projects | AWS AI Practitioner |
| IC4 | Staff Engineer | Drives technical direction across teams | Any AWS Associate certification |
| IC5 | Senior Staff Engineer | Sets long-term strategy for a program or account | Any AWS Associate certification |
| IC6 | Principal Engineer | Sets long-term strategy across an organization or major business lines | Any AWS Specialty certification |

The page presents two sets of training recommendations under the shared heading **ESI-recommended training**. The badge on each card identifies which set it belongs to.

| Recommendation set | Source and mapping | What the learner sees |
| --- | --- | --- |
| **ESI-recommended modules** | These match ESI’s training modules. The roadmap assigns `moduleIds` to individual career skills and technical tracks. Each ID is the filename stem of a module in the [ESI training content repository](https://github.com/essentialsoft/ai-training-content/tree/main/content). | A filled **ESI module** badge, the module title, and its description. The title opens the module’s Markdown file on GitHub. |
| **Newly recommended Udemy courses** | The roadmap assigns `courseIds` to individual career skills and named course groups within tracks. Each ID is the URL slug of a recommended course on [Udemy](https://udemy.com/). | An outlined **In review** badge, **Udemy ·** followed by the course duration, the course title, and its learning focus. The title opens the course on Udemy. |

The local catalogs supply each card’s details. The page assigns the badge by catalog, so every Udemy recommendation currently displays **In review**. [ESI module catalog](../src/content/esi-modules.md) · [Udemy course catalog](../src/content/udemy-courses.md) · [Resource card implementation](../src/pages/SoftwareDevelopmentPath.tsx)

The Vite plugin parses YAML front matter, validates its structure with Zod, and renders the Markdown body with raw HTML disabled. It also resolves every recommendation ID against the appropriate local catalog. An unknown ID fails the build and identifies the missing reference. External destination availability is outside this check. [Content plugin](../vite.content.ts) · [Content schemas](../src/lib/content-schema.ts)

### Catalog review on December 28, 2026

The review covered all 110 local Udemy entries, including courses available for future assignments. Each course slug, title, duration, and study focus was checked against Udemy’s English listing. Durations use the total length shown under **Course content**. The update revised 100 durations, three titles, and three study descriptions. The **In review** badge identifies newly recommended courses throughout the roadmap. [Udemy catalog](../src/content/udemy-courses.md)

All 29 ESI module titles and summaries were checked against their source files. A separate check of 49 embedded Udemy links found two issues that affect learners. The roadmap cards flag both.

- The DevOps module’s first Udemy link covers DOP-C02. Its second link opens preparation for the AIF-C01 AI Practitioner exam. [ESI DevOps module](https://github.com/essentialsoft/ai-training-content/blob/main/content/aws-devops-certificate.md) · [Second Udemy destination](https://www.udemy.com/course/aif-c01-comprehensive-aws-certified-ai-practitioner-aif-c01-bootcamp/)
- The GenAI in AWS module includes an AgentCore course that Udemy Business marks as retired. [ESI GenAI in AWS module](https://github.com/essentialsoft/ai-training-content/blob/main/content/genai-in-aws.md) · [Udemy Business listing](https://societegenerale.udemy.com/course/amazon-bedrock-agentcore/)

## Views and selection

Both views use a shared detail panel. At build time the content schema collects the recommendations from each IC level’s skills. If several skills reference the same resource, it appears on each relevant skill and just once on the level overview, in order of first appearance.

| Selection | Detail panel |
| --- | --- |
| Career level | Role, scope, required certification, SharePoint guidance, and every ESI module and Udemy course assigned to a skill in that level. |
| Skill within a level | Skill title, study topics, and the ESI modules and Udemy courses assigned to that skill. |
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
