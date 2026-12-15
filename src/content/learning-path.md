---
title: AI Development Knowledge Map
hubLabel: AI Mastery
relatedModulesLabel: "Related Modules:"
knowledgeAreas:
  - id: 1
    title: AI Fundamentals
    icon: Brain
    position:
      x: 20
      y: 20
    courseModules:
      - 1
      - 2
    resources:
      udemy:
        - Prompt Engineering for ChatGPT and AI Tools
        - ChatGPT Complete Guide
      pluralsight:
        - "GitHub Copilot: The Big Picture"
        - "Generative AI: The Big Picture"
      youtube:
        - Prompt Engineering Crash Course
      github:
        - name: Prompt Engineering Guide
          url: https://github.com/dair-ai/Prompt-Engineering-Guide
  - id: 2
    title: Prompt Engineering
    icon: MessageSquare
    position:
      x: 60
      y: 10
    courseModules:
      - 3
      - 4
      - 5
    resources:
      udemy:
        - Prompt Engineering for ChatGPT and AI Tools
      youtube:
        - "AI Coding Assistants: Copilot vs Cursor vs Others"
      github:
        - name: GitHub Copilot Labs
          url: https://github.com/github/copilot-labs
      papers:
        - Prompting GPT-3 to be Reliable
        - Prompt Engineering Patterns (DAIR AI)
  - id: 3
    title: AI-Assisted Coding
    icon: Code
    position:
      x: 10
      y: 60
    courseModules:
      - 6
      - 7
      - 8
      - 9
    resources:
      udemy:
        - React - The Complete Guide
        - Next.js & React - The Complete Guide
      pluralsight:
        - Building Applications with Node.js and Express 4.0
        - "Modern JavaScript: Getting Started"
      youtube:
        - React JS Full Course
        - Next.js 14 Full Course
      github:
        - name: Next.js
          url: https://github.com/vercel/next.js
        - name: Apollo Client
          url: https://github.com/apollographql/apollo-client
  - id: 4
    title: GenAI Applications
    icon: Bot
    position:
      x: 70
      y: 50
    courseModules:
      - 14
      - 15
      - 16
      - 17
    resources:
      udemy:
        - LangChain for LLM Application Development
        - "Generative AI: Build AI-Powered Apps"
      pluralsight:
        - "Applied AI: Generative AI for Developers"
      youtube:
        - LangChain 101 Tutorial
        - RAG Explained
        - "LLMOps: Why AI Ops Matter"
      github:
        - name: LangChain
          url: https://github.com/hwchase17/langchain
        - name: LlamaIndex
          url: https://github.com/jerryjliu/llama_index
      papers:
        - "RAG: Retrieval-Augmented Generation"
        - LLMOps Guide
        - Scaling Language Models with Agents
  - id: 5
    title: Data & Knowledge
    icon: Network
    position:
      x: 30
      y: 80
    courseModules:
      - 11
      - 12
      - 13
    resources:
      udemy:
        - Neo4j & Cypher - Complete Guide
        - ETL and Data Pipelines
      pluralsight:
        - "Applied Graph Databases: Neo4j"
        - Data Wrangling with Pandas
      youtube:
        - Neo4j Crash Course
        - Graph Databases Explained
      github:
        - name: Neo4j Graph Academy
          url: https://github.com/neo4j-graphacademy
        - name: Pandas
          url: https://github.com/pandas-dev/pandas
      papers:
        - FAIR Principles for Data Curation
        - Knowledge Graphs Survey
  - id: 6
    title: AI Security & Ethics
    icon: Shield
    position:
      x: 75
      y: 80
    courseModules:
      - 19
    resources:
      udemy:
        - "Responsible AI: Bias, Ethics & Law"
        - Introduction to AI Governance
      pluralsight:
        - "AI Security: Principles and Practices"
      youtube:
        - How to Prevent Prompt Injection
        - AI Governance Explained
      papers:
        - NIST AI Risk Management Framework
        - EU AI Act Overview
        - Microsoft Responsible AI Principles
connections:
  - from: 1
    to: 2
  - from: 1
    to: 3
  - from: 2
    to: 3
  - from: 3
    to: 4
  - from: 4
    to: 5
  - from: 1
    to: 6
quickActions:
  - icon: BookOpen
    title: Start Learning
    description: Begin with our foundational modules
    action:
      label: View All Modules →
      href: /
  - icon: Github
    title: Practice Projects
    description: Hands-on coding with AI tools
    status: Coming Soon
  - icon: Trophy
    title: Certification
    description: Earn your AI development certificate
    status: Coming Soon
---

Interactive knowledge map connecting our course modules with curated learning resources
