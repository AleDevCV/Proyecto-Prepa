# Graph Report - .  (2026-06-16)

## Corpus Check
- Corpus is ~1,608 words - fits in a single context window. You may not need a graph.

## Summary
- 87 nodes · 70 edges · 21 communities (10 shown, 11 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_TypeScript Configuration|TypeScript Configuration]]
- [[_COMMUNITY_Backend Dependencies|Backend Dependencies]]
- [[_COMMUNITY_Frontend Dev Dependencies|Frontend Dev Dependencies]]
- [[_COMMUNITY_Frontend Core Dependencies|Frontend Core Dependencies]]
- [[_COMMUNITY_Architecture Concepts|Architecture Concepts]]
- [[_COMMUNITY_App Layout Component|App Layout Component]]
- [[_COMMUNITY_Frontend Scripts|Frontend Scripts]]
- [[_COMMUNITY_Express Backend Server|Express Backend Server]]
- [[_COMMUNITY_TSConfig Structure|TSConfig Structure]]
- [[_COMMUNITY_ESLint Configuration|ESLint Configuration]]
- [[_COMMUNITY_Next.js Configuration|Next.js Configuration]]
- [[_COMMUNITY_PostCSS Configuration|PostCSS Configuration]]
- [[_COMMUNITY_SVG Asset File|SVG Asset: File]]
- [[_COMMUNITY_SVG Asset Globe|SVG Asset: Globe]]
- [[_COMMUNITY_SVG Asset Next|SVG Asset: Next]]
- [[_COMMUNITY_SVG Asset Vercel|SVG Asset: Vercel]]
- [[_COMMUNITY_SVG Asset Window|SVG Asset: Window]]
- [[_COMMUNITY_Docker Compose|Docker Compose]]
- [[_COMMUNITY_Claude Config|Claude Config]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `scripts` - 5 edges
3. `scripts` - 2 edges
4. `paths` - 2 edges
5. `express` - 1 edges
6. `cors` - 1 edges
7. `app` - 1 edges
8. `main` - 1 edges
9. `test` - 1 edges
10. `keywords` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (21 total, 11 thin omitted)

### Community 0 - "TypeScript Configuration"
Cohesion: 0.12
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 1 - "Backend Dependencies"
Cohesion: 0.14
Nodes (13): author, dependencies, cors, dotenv, express, description, keywords, license (+5 more)

### Community 2 - "Frontend Dev Dependencies"
Cohesion: 0.22
Nodes (9): devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom (+1 more)

### Community 3 - "Frontend Core Dependencies"
Cohesion: 0.25
Nodes (7): dependencies, next, react, react-dom, name, private, version

### Community 4 - "Architecture Concepts"
Cohesion: 0.40
Nodes (6): Backend API (Express), Client → Server HTTP Flow, Frontend App (Next.js + React), Frontend README, Next.js Agent Rules, Ponytail Lazy Senior Dev Rules

### Community 5 - "App Layout Component"
Cohesion: 0.40
Nodes (3): geistMono, geistSans, metadata

### Community 6 - "Frontend Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 7 - "Express Backend Server"
Cohesion: 0.50
Nodes (3): app, cors, express

## Knowledge Gaps
- **55 isolated node(s):** `express`, `cors`, `app`, `name`, `version` (+50 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `compilerOptions` connect `TypeScript Configuration` to `TSConfig Structure`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Frontend Dev Dependencies` to `Frontend Core Dependencies`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `scripts` connect `Frontend Scripts` to `Frontend Core Dependencies`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **What connects `express`, `cors`, `app` to the rest of the system?**
  _55 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TypeScript Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Backend Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._