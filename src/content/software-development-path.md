---
title: Software Development Path
attribution: Based on the ESi Career Guide
pageTitle: Software Development Path | GenAI Training
labels:
  career: Career levels
  tracks: Technical tracks
  track: Technical track
  expectation: Overall expectations
  courses: Gale Udemy courses
  optional: Optional
levels:
  - id: ic1
    role: Software Engineer I
    focus: Software foundations
    expectation: >-
      Learns fundamentals while delivering clearly scoped work with guidance. Follows existing code and team
      practices, uses documentation to work through simple blockers, and incorporates feedback.
    courseIds:
      - python-for-absolute-beginners-u
      - git-github-for-beginners-the-complete-hands-on-course
      - python-unit-testing-fundamentals
    skills:
      - id: programming
        title: Programming basics
        topics:
          - Control flow and functions
          - Types and collections
          - Debugging and error handling
        courseIds:
          - python-for-absolute-beginners-u
          - complete-python-bootcamp
          - codewithharry-python
      - id: git
        title: Git & code review
        topics:
          - Branches and commits
          - Pull requests and diffs
          - Applying review feedback
        courseIds:
          - git-github-for-beginners-the-complete-hands-on-course
          - basic-git-and-github
          - git-and-github-bootcamp
      - id: unit-tests
        title: Unit testing
        topics:
          - Assertions and fixtures
          - Boundary cases
          - Regression tests
        courseIds:
          - python-unit-testing-fundamentals
          - unit-testing-and-tdd-in-python
          - python-automation-pytest
          - react-testing-unit-testing-react-and-e2e-testing
          - spring-boot-unit-testing
      - id: web
        title: Web fundamentals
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
        topics:
          - Approved tools and data handling
          - Checking suggestions against the codebase
          - Testing generated code
        courseIds:
          - github-copilot
          - learn-cursor-ai
          - claude-code-ai-crash-course-for-developers
  - id: ic2
    role: Software Engineer II
    focus: Application development
    expectation: >-
      Independently delivers features and solutions with minimal guidance. Uses established design patterns,
      plans milestones for well-defined work, and brings design decisions to the team for review.
    courseIds:
      - react-js-build-6-real-world-react-apps-from-scratch
      - sql-and-postgresql
      - postman-api-automation-testing-with-javascript
    skills:
      - id: ui-api
        title: UI & API design
        topics:
          - Component state and accessibility
          - API contracts and input validation
          - Loading and error states
        courseIds:
          - react-crash-course-from-zero-to-hero
          - react-hook-form-the-complete-guide-with-react-js
          - react-js-build-6-real-world-react-apps-from-scratch
      - id: data-modeling
        title: Data modeling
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
        title: Integration testing
        topics:
          - Test data and fixtures
          - API and database tests
          - Reviewing test coverage
        courseIds:
          - postman-api-automation-testing-with-javascript
          - postman-crash-course-for-beginners-learn-rest-api-testing
          - playwright-python-automation-testing-pytest
      - id: ci-cd
        title: CI/CD basics
        topics:
          - Automated build and test stages
          - Configuration and secrets
          - Staging and release verification
        courseIds:
          - introduction-to-continuous-integration-and-continuous-delivery
          - github-actions-the-complete-guide
      - id: ai-output-validation
        title: AI output validation
        topics:
          - Checking sources and assumptions
          - Validating generated changes
          - Documenting repeatable workflows
        courseIds:
          - ai-code-review-evaluate-python-code-with-confidence
          - ai-assisted-legacy-code-review-and-modernization
          - agentic-coding-with-github-copilot-skills-agents-and-mcp
  - id: ic3
    role: Senior Software Engineer
    focus: Systems engineering
    expectation: >-
      Leads design and delivery of complex features and projects. Explains design trade-offs, coordinates
      contributors, and adjusts the delivery plan as dependencies and risks emerge.
    courseIds:
      - software-architecture-design-of-modern-large-scale-systems
      - cicd-testers
      - opentelemetry-observability
    skills:
      - id: system-design
        title: System design
        topics:
          - Service and data boundaries
          - Caching and asynchronous jobs
          - Performance and failure modes
        courseIds:
          - software-architecture-design-of-modern-large-scale-systems
          - rocking-system-design
          - the-complete-cloud-computing-software-architecture-patterns
      - id: safe-migrations
        title: Safe data migrations
        topics:
          - Backward-compatible schema changes
          - Phased data backfills
          - Validation and rollback
        courseIds:
          - liquibase
          - sql-and-postgresql
          - fastapi-guide
      - id: test-strategy
        title: Test strategy
        topics:
          - Risk-based test coverage
          - Unit, integration, and end-to-end tests
          - Acceptance tests and release checks
        courseIds:
          - istqb-advanced-level-test-manager-ctal
          - cicd-testers
          - istqb-advanced-test-automation
      - id: cloud-delivery
        title: Cloud deployment
        topics:
          - AWS CDK stacks and environment isolation
          - AWS network, identity, and compute choices
          - Staged deployment and recovery
        courseIds:
          - aws-cdk-for-professionals
          - aws-certified-solutions-architect-associate-saa-c03
          - aws-ecs-fargate
      - id: observability
        title: Observability
        topics:
          - Structured logs
          - Metrics and distributed traces
          - Alert thresholds and troubleshooting
        courseIds:
          - opentelemetry-observability
          - opentelemetry-foundations
          - grafana-prometheus-loki-alloy-tempo
      - id: ai-integration
        title: MCP, Agent Skills & RAG
        topics:
          - Model Context Protocol (MCP) tool schemas and permissions
          - Reusable Agent Skills for routine development tasks
          - Retrieval-augmented generation (RAG) grounded in cited sources
          - Test cases for tool calls and retrieval failures
        courseIds:
          - complete-mcp-developer-guide-ai-agents-servers-tools
          - agent-skills-claude-code-cursor-and-mcp-in-practice
          - langchain
      - id: ai-evaluation
        title: AI evaluation
        topics:
          - Representative evaluation cases
          - Baseline comparisons
          - Quality and privacy checks
        courseIds:
          - evaluation-for-llm-applications
          - evaluating-generative-models
          - ai-testing-deepeval-ragas-ollama
  - id: ic4
    role: Staff Engineer
    focus: Cross-team architecture
    expectation: >-
      Drives technical direction and solutions across teams. Aligns teams on shared architecture and engineering
      practices, and addresses dependencies and risks that affect delivery across team boundaries.
    courseIds:
      - microservices-contract-testing-with-pact
      - site-reliability-engineering-mastering-slo-and-error-budget
      - github-actions
    skills:
      - id: system-contracts
        title: Cross-system contracts
        topics:
          - Versioned interfaces
          - Dependency boundaries
          - Consumer contract testing
        courseIds:
          - microservices-contract-testing-with-pact
          - openapi-specification-swagger-tools-zero-to-master
          - rest-api
      - id: reliability
        title: Reliability engineering
        topics:
          - Service-level objectives
          - Failure isolation and recovery
          - Incident analysis
        courseIds:
          - site-reliability-engineering-mastering-slo-and-error-budget
          - sre-fundamentals-mastering-site-reliability-engineering
          - production-site-reliability-engineer
      - id: shared-ci-cd
        title: Shared CI/CD patterns
        topics:
          - Reusable pipelines
          - Automated quality gates
          - Release reliability and adoption metrics
        courseIds:
          - github-actions
          - github-actions-the-complete-guide
      - id: architecture-tradeoffs
        title: Architecture trade-offs
        topics:
          - Build-versus-buy analysis
          - Interoperability and maintenance cost
          - Architecture decision records
        courseIds:
          - software-architecture-system-design-practical-case-studies
          - architecting-software-modeling-viewpoints-c4
          - the-complete-cloud-computing-software-architecture-patterns
      - id: ai-architecture
        title: Cross-team AI architecture
        topics:
          - Versioned MCP contracts and tool access boundaries
          - Shared Agent Skills and compatibility testing
          - Reusable RAG patterns with source permissions and fallback behavior
          - Release gates for retrieval and tool changes
        courseIds:
          - agentic-ai-architectures-with-patterns-frameworks-and-mcp
          - generative-ai-architectures-with-llm-prompt-rag-vector-db
          - generative-and-agentic-ai-in-production
      - id: ai-assurance
        title: AI assurance
        topics:
          - Shared evaluation criteria
          - Guardrails and fallback behavior
          - Human review thresholds
        courseIds:
          - nist-ai-risk-management-framework-rmf-masterclass
          - amazon-bedrock-aws-generative-ai
          - ai-governance-risk-compliance
  - id: ic5
    role: Senior Staff Engineer
    focus: Program architecture
    expectation: >-
      Defines long-term technical strategy across the program or account. Sets direction for critical platforms,
      sequences modernization and investment across teams, and connects technical choices to program outcomes.
    skills:
      - id: platform-architecture
        title: Platform architecture
        topics:
          - Shared services and interfaces
          - Identity and data boundaries
          - Platform adoption patterns
      - id: migration-strategy
        title: Migration strategy
        topics:
          - Dependencies across applications
          - Incremental modernization
          - Migration sequencing and risk
      - id: cost-capacity
        title: Cost & capacity modeling
        topics:
          - Total cost of ownership
          - Demand and capacity forecasts
          - Investment scenarios
      - id: program-measurement
        title: Program measurement
        topics:
          - Reliability and delivery baselines
          - Adoption trends
          - Measures tied to program outcomes
      - id: ai-platform-design
        title: AI platform design
        topics:
          - Shared model access and service identity
          - MCP tool registries, access policies, and telemetry
          - Agent Skills catalog, versioning, and release process
          - RAG ingestion and index isolation across tenants
          - Shared evaluation infrastructure for quality, cost, latency, and safety
  - id: ic6
    role: Principal Engineer
    focus: Enterprise strategy
    expectation: >-
      Defines long-term technical strategy across the organization or major business lines. Sets a multi-year
      architecture direction, shapes investment priorities, and establishes engineering standards across organizations.
    skills:
      - id: enterprise-architecture
        title: Enterprise architecture
        topics:
          - Target architectures across business lines
          - Legacy modernization and retirement
          - Cross-organization interoperability
      - id: technology-investment
        title: Technology investment
        topics:
          - Multi-year investment scenarios
          - Business value and risk models
          - Portfolio prioritization
      - id: engineering-governance
        title: Engineering governance
        topics:
          - Organization-wide engineering standards
          - Architecture review and exceptions
          - Measuring outcomes across business lines
      - id: strategic-communication
        title: Strategic communication
        topics:
          - Executive briefings
          - Communicating technical uncertainty and risk
          - Cross-organization decision-making
      - id: ai-lifecycle
        title: AI lifecycle governance
        topics:
          - AI investment and operating models
          - Enterprise trust and interoperability standards for MCP
          - Agent Skills provenance, distribution, and retirement
          - RAG data retention, auditability, and portability
          - Evaluation, monitoring, and incident standards across organizations
tracks:
  foundations:
    title: Foundations
    icon: Code2
    topics:
      - Programming and debugging
      - Git and code review
      - HTTP and data basics
      - Unit testing
    courseGroups:
      - title: Programming and version control
        courseIds:
          - python-for-absolute-beginners-u
          - complete-python-bootcamp
          - codewithharry-python
          - git-github-for-beginners-the-complete-hands-on-course
          - basic-git-and-github
          - git-and-github-bootcamp
      - title: Web and data basics
        courseIds:
          - api-and-web-service-introduction
          - internet-and-web-development-fundamentals
          - relational-database-design
      - title: Debugging and unit testing
        courseIds:
          - python-debugging-with-visual-studio-code
          - python-unit-testing-fundamentals
          - unit-testing-and-tdd-in-python
          - python-automation-pytest
  frontend:
    title: Frontend
    icon: AppWindow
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
          - understanding-typescript
          - react-crash-course-from-zero-to-hero
          - react-js-build-6-real-world-react-apps-from-scratch
          - react-hook-form-the-complete-guide-with-react-js
      - title: Component and browser testing
        courseIds:
          - react-testing-unit-testing-react-and-e2e-testing
          - react-testing-library-and-jest
          - playwright-tutorials-automation-testing
  backend:
    title: Backend
    icon: Server
    topics:
      - API design and error handling
      - SQL and schema migrations
      - Graph data and search indexes
      - Validation and authorization
      - Service integration testing
    courseGroups:
      - title: API design and implementation
        courseIds:
          - rest-api
          - fastapi-guide
          - nodejs-the-complete-guide
      - title: Databases and migrations
        courseIds:
          - relational-database-design
          - sql-for-beginners-course
          - sql-and-postgresql
          - liquibase
          - database-engines-crash-course
      - title: Graph data and search
        courseIds:
          - graph-databases-neo4j-rdf-knowledge-graphs-graphrag
          - elasticsearch-and-elastic-stack
      - title: Service contracts and testing
        courseIds:
          - openapi-specification-swagger-tools-zero-to-master
          - spring-boot-unit-testing
          - postman-crash-course-for-beginners-learn-rest-api-testing
          - postman-api-automation-testing-with-javascript
          - microservices-contract-testing-with-pact
  full-stack:
    title: Full-stack
    icon: Layers3
    topics:
      - System design across UI, API, and data
      - End-to-end software verification
      - CI/CD and infrastructure as code
      - Monitoring and recovery
    courseGroups:
      - title: Application and system design
        courseIds:
          - the-complete-web-development-bootcamp
          - full-stack-react-bootcamp-with-net-api
          - software-architecture-design-of-modern-large-scale-systems
          - rocking-system-design
          - the-complete-cloud-computing-software-architecture-patterns
          - software-architecture-system-design-practical-case-studies
          - architecting-software-modeling-viewpoints-c4
      - title: Test strategy and automation
        courseIds:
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
    topics:
      - Model APIs and RAG with citations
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
      - title: Production operations and cost
        courseIds:
          - generative-and-agentic-ai-in-production
          - deploy-ai-smarter-llm-scalability-ml-ops-cost-efficiency
          - finops-for-genai
---
