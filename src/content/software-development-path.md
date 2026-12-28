---
title: Software Development Path
attribution: Based on the ESi Career Guide
pageTitle: Software Development Path | GenAI Training
labels:
  career: Career levels
  requiredCertification: Required certification
  tracks: Technical tracks
  track: Technical track
  training: ESI-recommended training
  esiModule: ESI module
  inReview: In review
  courseProvider: Udemy
  optional: Optional
courseAccess:
  intro: For Udemy access instructions, see
  label: Training Resources
  href: https://academy.essential-soft.ai/training-resources
levels:
  - id: ic1
    role: Software Engineer I
    focus: Software foundations
    summary: Learns fundamentals while delivering clearly scoped work with guidance.
    requiredCertification: AWS Cloud Practitioner by the end of the first year
    skills:
      - id: programming
        title: Programming basics
        moduleIds:
          - python
          - typescript
        topics:
          - Basic syntax in a language such as Python, Java, or JavaScript
          - Control flow and functions
          - Types and collections
          - Debugging and error handling
          - Following existing code style and architecture with guidance
        courseIds:
          - python-for-absolute-beginners-u
          - java-for-complete-beginners
          - javascript-basics-for-beginners
          - complete-python-bootcamp
          - codewithharry-python
      - id: git
        title: Git & code review
        moduleIds:
          - introduction-to-ai-powered-ides
        topics:
          - Branches and commits
          - Pull requests and diffs
          - Applying reviewer feedback to make a change production-ready
        courseIds:
          - git-github-for-beginners-the-complete-hands-on-course
          - basic-git-and-github
          - git-and-github-bootcamp
      - id: unit-tests
        title: Unit testing
        moduleIds:
          - introduction-to-ai-powered-ides
        topics:
          - Assertions and fixtures
          - Boundary cases
          - Regression tests
          - Following the team's testing and validation practices
        courseIds:
          - python-unit-testing-fundamentals
          - unit-testing-and-tdd-in-python
          - python-automation-pytest
          - react-testing-unit-testing-react-and-e2e-testing
          - spring-boot-unit-testing
      - id: web
        title: Web fundamentals
        moduleIds:
          - web-development
        topics:
          - HTTP and JSON
          - Browser-to-API data flow
          - Relational data basics
        courseIds:
          - api-and-web-service-introduction
          - internet-and-web-development-fundamentals
          - the-complete-web-development-bootcamp
      - id: ai-assisted-coding
        title: AI-assisted coding
        moduleIds:
          - fundamentals
          - google-ai-essentials
          - introduction-to-ai-powered-ides
          - copilot-essentials
          - prompt-engineering
          - aws-ai-practitioner
        topics:
          - Using approved tools with guidance to summarize, debug, or draft
          - Protecting sensitive data according to team policy
          - Checking AI output before using it in code, documents, or decisions
          - Testing generated changes against the existing codebase
        courseIds:
          - github-copilot
          - learn-cursor-ai
          - claude-code-ai-crash-course-for-developers
      - id: delivery-communication
        title: Task delivery & communication
        topics:
          - Tracking scoped tasks against team deadlines
          - Reading documentation and code to resolve blockers and asking for help when needed
          - Documenting changes and sharing what new teammates need to get started
          - Asking clarifying questions and sharing ideas in team discussions
          - Updating the team on progress and communicating with stakeholders with guidance
        courseIds:
          - git-github-for-beginners-the-complete-hands-on-course
  - id: ic2
    role: Software Engineer II
    focus: Application development
    summary: Independently delivers features and solutions with minimal guidance.
    requiredCertification: AWS Cloud Practitioner
    skills:
      - id: ui-api
        title: UI & API design
        moduleIds:
          - react
          - front-end-ui-component-library
          - web-development
          - typescript
          - fastapi
          - java
          - nodejs
          - graphql
        topics:
          - Component state and accessibility
          - API contracts and input validation
          - Loading and error states
          - Applying existing architecture and code patterns independently
          - Writing a design document for an owned feature with reviewer feedback
        courseIds:
          - react-crash-course-from-zero-to-hero
          - react-hook-form-the-complete-guide-with-react-js
          - react-js-build-6-real-world-react-apps-from-scratch
      - id: data-modeling
        title: Data modeling
        moduleIds:
          - database
        topics:
          - SQL queries and joins
          - Keys and constraints
          - Transactions and schema changes
          - Graph entities and relationships
          - Search indexes and document mappings
        courseIds:
          - sql-and-postgresql
          - relational-database-design
          - sql-for-beginners-course
          - graph-databases-neo4j-rdf-knowledge-graphs-graphrag
          - elasticsearch-and-elastic-stack
      - id: integration-tests
        title: Code review & integration testing
        moduleIds:
          - fastapi
        topics:
          - Test data and fixtures
          - API and database tests
          - Reviewing peers' changes and test coverage
          - Delivering production-ready code with minimal reviewer support
          - Improving the team's documented testing and validation practices
        courseIds:
          - postman-api-automation-testing-with-javascript
          - postman-crash-course-for-beginners-learn-rest-api-testing
          - playwright-python-automation-testing-pytest
      - id: ci-cd
        title: CI/CD basics
        moduleIds:
          - claude-code
        topics:
          - Automated build and test stages
          - Configuration and secrets
          - Staging and release verification
        courseIds:
          - introduction-to-continuous-integration-and-continuous-delivery
          - github-actions-the-complete-guide
      - id: ai-output-validation
        title: AI output validation
        moduleIds:
          - claude-code
          - prompt-engineering
        topics:
          - Using approved AI tools independently for research, implementation, and documentation
          - Checking sources, validating outputs, and recording important assumptions
          - Sharing effective prompts, workflows, and lessons with teammates
        courseIds:
          - ai-code-review-evaluate-python-code-with-confidence
          - ai-assisted-legacy-code-review-and-modernization
          - agentic-coding-with-github-copilot-skills-agents-and-mcp
      - id: feature-delivery
        title: Feature delivery & teamwork
        topics:
          - Delivering a well-defined project independently within agreed guardrails
          - Setting milestones, breaking work into tasks, and running a retrospective with light support
          - Presenting designs and progress and proposing improvements in team discussions
          - Mentoring junior engineers, maintaining team documentation, and presenting in technical forums
          - Proactively updating stakeholders and tailoring the message to cross-functional partners
        courseIds:
          - agile-metrics-project-management
  - id: ic3
    role: Senior Software Engineer
    focus: Complex project design and delivery
    summary: Leads design and delivery of complex features and projects.
    requiredCertification: AWS AI Practitioner
    skills:
      - id: system-design
        title: System design
        moduleIds:
          - system-design
          - database
          - aws-certified-data-engineer
          - aws-certified-solutions-architect
        topics:
          - Adapt an existing design to handle a new edge case while keeping service and data boundaries clear
          - Write a design document that several developers can implement and review
          - Compare options such as caching and asynchronous jobs against the team's performance and reliability goals
        courseIds:
          - software-architecture-design-of-modern-large-scale-systems
          - rocking-system-design
          - the-complete-cloud-computing-software-architecture-patterns
      - id: safe-migrations
        title: Safe data migrations
        moduleIds:
          - aws-certified-data-engineer
        topics:
          - Identify the services and teams affected by a schema change
          - Plan backward-compatible changes and phased backfills with the developers who depend on them
          - Agree on validation and rollback steps before releasing the change
        courseIds:
          - liquibase
          - sql-and-postgresql
          - fastapi-guide
      - id: test-strategy
        title: Code review and test strategy
        moduleIds:
          - aws-devops-certificate
        topics:
          - Review critical changes for maintainability, extensibility, and test coverage
          - Choose unit, integration, or end-to-end tests based on the risk to users
          - Use acceptance tests and release checks to demonstrate that a complex feature works
        courseIds:
          - istqb-advanced-level-test-manager-ctal
          - cicd-testers
          - istqb-advanced-test-automation
      - id: cloud-delivery
        title: Cloud deployment
        moduleIds:
          - aws-certified-solutions-architect
          - aws-devops-certificate
          - genai-in-aws
        topics:
          - Document network, identity, and compute choices for an AWS deployment
          - Use isolated environments, staged releases, and recovery checks to reduce deployment risk
        courseIds:
          - aws-cdk-for-professionals
          - aws-certified-solutions-architect-associate-saa-c03
          - aws-ecs-fargate
      - id: observability
        title: Observability
        moduleIds:
          - aws-devops-certificate
        topics:
          - Use structured logs, metrics, and traces to investigate failures in a service the team owns
          - Document alert thresholds and recovery steps so teammates can diagnose the next incident
        courseIds:
          - opentelemetry-observability
          - opentelemetry-foundations
          - grafana-prometheus-loki-alloy-tempo
      - id: ai-integration
        title: AI-assisted team workflows
        moduleIds:
          - aws-ai-practitioner
          - mcp
          - rag
          - agentic-ai-course
          - claude-code
          - introduction-to-llm-engineering
          - genai-in-aws
        topics:
          - Pilot a development, testing, or support workflow where AI could improve quality, speed, or coverage
          - Document a safe, repeatable workflow that teammates can use and verify
          - For practice, connect an MCP tool, package a routine task as an Agent Skill, or check sources in a RAG response
        courseIds:
          - complete-mcp-developer-guide-ai-agents-servers-tools
          - agent-skills-claude-code-cursor-and-mcp-in-practice
          - langchain
      - id: ai-evaluation
        title: AI evaluation
        moduleIds:
          - introduction-to-llm-engineering
          - rag
          - ai-coding-lessons-learned
        topics:
          - Compare pilot results with the team's baseline using representative cases
          - Coach teammates on checking outputs, protecting private data, and recognizing model limitations
        courseIds:
          - evaluation-for-llm-applications
          - evaluating-generative-models
          - ai-testing-deepeval-ragas-ollama
      - id: project-delivery
        title: Project delivery and mentoring
        moduleIds:
          - leadership
        topics:
          - Coordinate contributors, set milestones, and revise estimates when dependencies or technical risks change
          - Lead discussions to a decision and keep cross-functional partners informed of progress and risks
          - Mentor junior engineers through reviews, maintain team documentation, and present lessons from project retrospectives
  - id: ic4
    role: Staff Engineer
    focus: Cross-team technical direction
    summary: Drives technical direction and solutions across teams.
    requiredCertification: Any AWS Associate certification
    skills:
      - id: system-contracts
        title: Cross-system contracts
        moduleIds:
          - system-design
          - mcp
        topics:
          - Guide teams through interface and dependency decisions when their designs affect each other
          - Agree on versioning and consumer contract tests with the teams that use an interface
        courseIds:
          - microservices-contract-testing-with-pact
          - openapi-specification-swagger-tools-zero-to-master
          - rest-api
      - id: reliability
        title: Reliability engineering
        moduleIds:
          - aws-certified-solutions-architect
          - aws-devops-certificate
        topics:
          - Set service-level objectives with teams that share a production dependency
          - Anticipate failure modes and agree on isolation and recovery measures early in design
          - Use incident findings and critical code reviews to raise reliability standards across teams
        courseIds:
          - site-reliability-engineering-mastering-slo-and-error-budget
          - sre-fundamentals-mastering-site-reliability-engineering
          - production-site-reliability-engineer
      - id: shared-ci-cd
        title: Shared CI/CD patterns
        moduleIds:
          - aws-devops-certificate
          - ai-coding-lessons-learned
        topics:
          - Agree on reusable pipelines, quality checks, and documentation where teams share release bottlenecks
          - Measure whether the changes improve developer efficiency, testing, or release reliability
        courseIds:
          - github-actions
          - github-actions-the-complete-guide
      - id: architecture-tradeoffs
        title: Architecture trade-offs
        moduleIds:
          - system-design
          - aws-certified-solutions-architect
          - leadership
        topics:
          - Write and review design documents for complex work that spans teams or a deep technical domain
          - Compare interoperability and maintenance costs and explain the trade-offs to affected teams
          - Build agreement on the technical roadmap with cross-functional partners and revise it when concerns arise
        courseIds:
          - software-architecture-system-design-practical-case-studies
          - architecting-software-modeling-viewpoints-c4
          - the-complete-cloud-computing-software-architecture-patterns
      - id: ai-architecture
        title: AI adoption and tooling decisions
        moduleIds:
          - mcp
          - agentic-ai-course
          - introduction-to-llm-engineering
          - aws-certified-genai-pro
        topics:
          - Lead adoption of an AI workflow across one or more teams and measure its effect on productivity or quality
          - Weigh business value, risk, and maintenance costs when deciding whether to build or buy AI tooling
          - For practice, compare options for shared MCP tools, reusable Agent Skills, or a RAG service
        courseIds:
          - agentic-ai-architectures-with-patterns-frameworks-and-mcp
          - generative-ai-architectures-with-llm-prompt-rag-vector-db
          - generative-and-agentic-ai-in-production
      - id: ai-assurance
        title: AI assurance
        moduleIds:
          - introduction-to-llm-engineering
          - aws-certified-genai-pro
        topics:
          - Establish shared guardrails, evaluation criteria, and review practices for AI-assisted work
          - Agree on when human judgment is required and how teams should fall back if an AI system fails
        courseIds:
          - nist-ai-risk-management-framework-rmf-masterclass
          - amazon-bedrock-aws-generative-ai
          - ai-governance-risk-compliance
      - id: cross-team-delivery
        title: Cross-team delivery and mentoring
        moduleIds:
          - leadership
        topics:
          - Secure resources for shared priorities, coordinate milestones, and address delivery risks early
          - Develop junior and senior engineers through technical feedback and help senior engineers mentor others
          - Review technical artifacts across teams, close documentation gaps, and share findings in technical forums
  - id: ic5
    role: Senior Staff Engineer
    focus: Program architecture
    summary: Defines long-term technical strategy across the program or account.
    requiredCertification: Any AWS Associate certification
    skills:
      - id: platform-architecture
        title: Cross-team architecture
        moduleIds:
          - system-design
          - aws-certified-solutions-architect
        topics:
          - Write a technical vision for a platform shared by several teams
          - Set design practices and review decisions where requirements are uncertain
          - Identify a shared solution that opens a new customer or business opportunity
      - id: migration-strategy
        title: Delivering multi-team programs
        topics:
          - Plan a migration across teams with clear owners, dependencies, and milestones
          - Anticipate failure modes and adjust dates as scope changes
          - Coordinate updates and use retrospectives to improve the next release
        courseIds:
          - migration-to-aws
      - id: cost-capacity
        title: Funding and aligning priorities
        topics:
          - Build a funding case that connects cost and capacity choices to customer outcomes
          - Seek agreement on a shared roadmap with engineering teams and senior stakeholders
          - Address objections and explain trade-offs to technical and external audiences
        courseIds:
          - business-cases
          - finops-certified-practitioner-complete-training-for-success
      - id: program-measurement
        title: Program quality and reliability
        moduleIds:
          - aws-devops-certificate
        topics:
          - Review critical code changes and resolve complex production failures across teams
          - Define shared reliability and testing standards for maintainable systems
          - Measure whether better tooling, tests, and documentation improve developer efficiency
      - id: developing-technical-leaders
        title: Developing technical leaders
        moduleIds:
          - leadership
        topics:
          - Mentor Senior and Staff engineers who can coach others
          - Review technical work across teams and share what engineers learn
          - Represent the program in engineering leadership and external technical forums
      - id: ai-platform-design
        title: AI strategy across teams
        moduleIds:
          - agentic-ai-course
          - introduction-to-llm-engineering
          - aws-certified-genai-pro
        topics:
          - Set a common direction for AI platform use across teams in a program
          - Align data access, platform operations, security, and engineering practices
          - Evaluate model quality, cost, latency, safety, and business impact
          - Coach teams on applied AI patterns and responsible use
        courseIds:
          - finops-for-genai
  - id: ic6
    role: Principal Engineer
    focus: Enterprise strategy
    summary: Defines long-term technical strategy across the organization or major business lines.
    requiredCertification: Any AWS Specialty certification
    skills:
      - id: enterprise-architecture
        title: Enterprise architecture
        moduleIds:
          - system-design
        topics:
          - Write a multi-year architecture strategy spanning organizations or business lines
          - Guide technically risky or contentious modernization decisions
          - Adapt industry practices to improve performance, cost, security, or extensibility
        courseIds:
          - enterprise-architecture-by-example
      - id: technology-investment
        title: Multi-year investment and delivery
        topics:
          - Secure resources for multi-year technology investments tied to company objectives
          - Align milestones and responsibilities across organizations as scope changes
          - Deliver measurable value in stages and address risks to long-term outcomes
        courseIds:
          - business-cases
          - defining-a-digital-transformation-roadmap
      - id: engineering-governance
        title: Organization-wide quality and reliability
        moduleIds:
          - system-design
        topics:
          - Shape a multi-year quality strategy that teams can sustain through changes in ownership
          - Review critical changes and establish examples of maintainable, extensible systems
          - Improve testing, documentation, and developer efficiency across organizations
      - id: strategic-communication
        title: Executive and peer alignment
        moduleIds:
          - leadership
        topics:
          - Explain a cross-organization technical strategy and its trade-offs to executives
          - Build agreement with peer technical leaders on decisions affecting several business lines
          - Adapt the same technical vision for engineering, product, and business audiences
        courseIds:
          - how-to-meet-present-to-an-executive-the-complete-playbook
      - id: developing-staff-leaders
        title: Mentoring Staff and Senior Staff engineers
        moduleIds:
          - leadership
        topics:
          - Develop Staff and Senior Staff engineers who can mentor future technical leaders
          - Use technical reviews and knowledge sharing to improve company-wide engineering practices
          - Represent engineering in leadership and executive discussions
      - id: ai-lifecycle
        title: Enterprise AI strategy and governance
        moduleIds:
          - introduction-to-llm-engineering
          - aws-certified-genai-pro
        topics:
          - Connect multi-year AI priorities to company strategy and product opportunities
          - Guide investments in AI platforms, talent, governance, and operating models
          - Define standards for responsible use, evaluation, and lifecycle management
          - Lead adoption of valuable AI capabilities across organizations
        courseIds:
          - ai-governance-and-compliance
tracks:
  foundations:
    title: Foundations
    icon: Code2
    moduleIds:
      - python
      - typescript
      - web-development
      - fundamentals
      - google-ai-essentials
      - introduction-to-ai-powered-ides
      - copilot-essentials
      - prompt-engineering
    topics:
      - Programming and debugging in Python, Java, and JavaScript
      - Git and code review
      - HTTP and data basics
      - Unit testing
      - Reviewing and testing AI-assisted code changes
    courseGroups:
      - title: Programming and version control
        courseIds:
          - python-for-absolute-beginners-u
          - java-for-complete-beginners
          - javascript-basics-for-beginners
          - complete-python-bootcamp
          - codewithharry-python
          - git-github-for-beginners-the-complete-hands-on-course
          - basic-git-and-github
          - git-and-github-bootcamp
      - title: Web and data basics
        courseIds:
          - web-design-html-css-js
          - api-and-web-service-introduction
          - postman-crash-course-for-beginners-learn-rest-api-testing
          - internet-and-web-development-fundamentals
          - relational-database-design
          - sql-for-beginners-course
      - title: Debugging and unit testing
        courseIds:
          - python-debugging-with-visual-studio-code
          - python-unit-testing-fundamentals
          - unit-testing-and-tdd-in-python
          - python-automation-pytest
      - title: AI-assisted coding and review
        courseIds:
          - github-copilot
  frontend:
    title: Frontend
    icon: AppWindow
    moduleIds:
      - web-development
      - typescript
      - react
      - front-end-ui-component-library
      - graphql
    topics:
      - HTML, CSS, and JavaScript or TypeScript
      - Accessible and responsive UI
      - Component state and API integration
      - User workflow testing
    courseGroups:
      - title: Responsive and accessible interfaces
        courseIds:
          - web-design-html-css-js
          - design-and-develop-a-killer-website-with-html5-and-css3
          - introduction-to-web-accessibility-wcag21
      - title: TypeScript, React, and API integration
        courseIds:
          - javascript-basics-for-beginners
          - understanding-typescript
          - react-crash-course-from-zero-to-hero
          - react-js-build-6-real-world-react-apps-from-scratch
          - react-hook-form-the-complete-guide-with-react-js
          - full-stack-react-bootcamp-with-net-api
      - title: Component and browser testing
        courseIds:
          - react-testing-unit-testing-react-and-e2e-testing
          - react-testing-library-and-jest
          - playwright-tutorials-automation-testing
          - playwright-python-automation-testing-pytest
  backend:
    title: Backend
    icon: Server
    moduleIds:
      - python
      - typescript
      - java
      - nodejs
      - fastapi
      - graphql
      - database
      - aws-certified-data-engineer
      - aws-certified-solutions-architect
      - system-design
    topics:
      - API design and error handling
      - SQL, schema changes, and data migration
      - Graph data and search indexes
      - Validation and authorization
      - Service integration testing
    courseGroups:
      - title: API design and implementation
        courseIds:
          - api-and-web-service-introduction
          - rest-api
          - fastapi-guide
          - nodejs-the-complete-guide
      - title: Databases and migrations
        courseIds:
          - relational-database-design
          - sql-for-beginners-course
          - sql-and-postgresql
          - liquibase
          - complete-guide-to-data-migration
          - database-engines-crash-course
      - title: Graph data and search
        courseIds:
          - graph-databases-neo4j-rdf-knowledge-graphs-graphrag
          - elasticsearch-and-elastic-stack
      - title: Service contracts and testing
        courseIds:
          - openapi-specification-swagger-tools-zero-to-master
          - unit-testing-and-tdd-in-python
          - spring-boot-unit-testing
          - postman-crash-course-for-beginners-learn-rest-api-testing
          - postman-api-automation-testing-with-javascript
          - microservices-contract-testing-with-pact
  full-stack:
    title: Full-stack
    icon: Layers3
    moduleIds:
      - web-development
      - typescript
      - react
      - graphql
      - fastapi
      - nodejs
      - database
      - system-design
      - aws-certified-solutions-architect
      - aws-devops-certificate
      - leadership
      - ai-coding-lessons-learned
      - claude-code
    topics:
      - System design across UI, API, and data
      - End-to-end software verification
      - CI/CD, infrastructure as code, and internal developer platforms
      - Cloud migration and workload costs
      - Monitoring and recovery
    courseGroups:
      - title: Connecting the UI, API, and database
        courseIds:
          - the-complete-web-development-bootcamp
          - full-stack-react-bootcamp-with-net-api
          - understanding-typescript
          - sql-and-postgresql
          - learn-cursor-ai
      - title: System design
        courseIds:
          - software-architecture-design-of-modern-large-scale-systems
          - rocking-system-design
          - the-complete-cloud-computing-software-architecture-patterns
          - software-architecture-system-design-practical-case-studies
          - architecting-software-modeling-viewpoints-c4
      - title: Test strategy and automation
        courseIds:
          - react-testing-unit-testing-react-and-e2e-testing
          - microservices-contract-testing-with-pact
          - playwright-tutorials-automation-testing
          - playwright-python-automation-testing-pytest
          - istqb-advanced-test-automation
          - istqb-advanced-level-test-manager-ctal
      - title: CI/CD and release verification
        courseIds:
          - introduction-to-continuous-integration-and-continuous-delivery
          - github-actions-the-complete-guide
          - github-actions
          - cicd-testers
      - title: AWS infrastructure and deployment
        courseIds:
          - aws-cdk-for-professionals
          - aws-certified-solutions-architect-associate-saa-c03
          - aws-ecs-fargate
          - migration-to-aws
      - title: Developer platforms and GitOps
        courseIds:
          - introduction-to-platform-engineering
          - from-devops-to-platform-engineering-master-backstage-idps
      - title: Cloud workload costs
        courseIds:
          - finops-certified-practitioner-complete-training-for-success
          - ultimate-aws-finops-cloud-cost-management-masterclass
          - complete-azure-finops-masterclass-ultimate-cost-savings
      - title: Observability and reliability
        courseIds:
          - opentelemetry-foundations
          - opentelemetry-observability
          - grafana-prometheus-loki-alloy-tempo
          - sre-fundamentals-mastering-site-reliability-engineering
          - site-reliability-engineering-mastering-slo-and-error-budget
          - production-site-reliability-engineer
  applied-ai:
    title: Applied AI
    icon: Bot
    optional: true
    moduleIds:
      - fundamentals
      - google-ai-essentials
      - prompt-engineering
      - introduction-to-ai-powered-ides
      - copilot-essentials
      - claude-code
      - ai-coding-lessons-learned
      - aws-ai-practitioner
      - genai-in-aws
      - introduction-to-llm-engineering
      - database
      - rag
      - mcp
      - agentic-ai-course
      - aws-certified-genai-pro
    topics:
      - Model APIs and RAG with citations
      - Integrating model responses into web applications
      - MCP tools and reusable Agent Skills
      - Software tests and model evaluations
      - Data protection and human review
      - Quality, cost, and latency monitoring
    courseGroups:
      - title: AI-assisted development and review
        courseIds:
          - github-copilot
          - learn-cursor-ai
          - claude-code-ai-crash-course-for-developers
          - ai-code-review-evaluate-python-code-with-confidence
          - ai-assisted-legacy-code-review-and-modernization
      - title: MCP, Agent Skills, and agent design
        courseIds:
          - agentic-coding-with-github-copilot-skills-agents-and-mcp
          - complete-mcp-developer-guide-ai-agents-servers-tools
          - agent-skills-claude-code-cursor-and-mcp-in-practice
          - agentic-ai-architectures-with-patterns-frameworks-and-mcp
      - title: Models and retrieval
        courseIds:
          - llm-engineering-master-ai-and-large-language-models
          - generative-ai-architectures-with-llm-prompt-rag-vector-db
          - langchain
          - graph-databases-neo4j-rdf-knowledge-graphs-graphrag
      - title: AI application projects in Python and React
        courseIds:
          - codewithharry-python
          - react-js-build-6-real-world-react-apps-from-scratch
          - react-crash-course-from-zero-to-hero
      - title: Evaluation
        courseIds:
          - evaluation-for-llm-applications
          - evaluating-generative-models
          - ai-testing-deepeval-ragas-ollama
          - evaluating-ai-agents
      - title: Safeguards and oversight
        courseIds:
          - amazon-bedrock-aws-generative-ai
          - ai-governance-the-fundamentals-of-ai-governance
          - nist-ai-risk-management-framework-rmf-masterclass
          - ai-governance-risk-compliance
          - ai-governance-and-compliance
          - ai-governance-professional-aigp
      - title: Production operations and cost
        courseIds:
          - generative-and-agentic-ai-in-production
          - deploy-ai-smarter-llm-scalability-ml-ops-cost-efficiency
          - finops-for-genai
          - grafana-prometheus-loki-alloy-tempo
---

For full details on this career level, visit the [ESI SharePoint site](https://essentialsoftcom.sharepoint.com/).
