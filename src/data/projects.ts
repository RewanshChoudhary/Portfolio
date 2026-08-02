export interface Project {
  title: string;
  date: string;
  description: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projectsData: Project[] = [
  {
    title: "Multi-Agent Research Assistant",
    date: "Present",
    techStack: ["Spring Boot", "Python", "DuckDuckGo", "Redis Streams", "Docker"],
    githubUrl: "https://github.com/RewanshChoudhary/ResearchBuddy",
    description: [
      "Designed a multi-agent LLM pipeline (Search → Scrape → Summarize → FactCheck → Analyze) orchestrated by a Python asyncio worker consuming Redis Streams consumer groups for at-least-once delivery.",
      "Implemented the Transactional Outbox pattern via TransactionSynchronizationManager.afterCommit() to guarantee Redis enqueue only after DB commit, eliminating worker race conditions.",
      "Built a token-overlap fact-checking engine with per-domain confidence thresholds (0.85 for MEDICAL/LEGAL) and decoupled the worker from the DB via authenticated internal HTTP callbacks (/complete, /fail, /status).",
      "Designed a scalable Redis Streams messaging pipeline with consumer groups, domain-aware source ranking, URL deduplication, and memory-efficient stream retention.",
    ],
  },
  {
    title: "Real-Time IoT Sensor Alert System",
    date: "Sep 2025",
    techStack: ["Spring Boot", "Kafka Streams", "PostGIS", "STOMP WebSocket"],
    githubUrl: "https://github.com/RewanshChoudhary/SensorDetailsAndAlertSystems",
    description: [
      "Built a Kafka Streams topology with 20-second tumbling windows for per-sensor averages; performed threshold alert detection on the raw pre-aggregation stream to minimize alert latency.",
      "Persisted geospatial readings via PostGIS (SRID 4326), Hibernate Spatial, and JTS Point types with spatial indexes; automated a 7-day operational / 30-day archive tiered retention policy via a scheduled job.",
      "Fanned out Kafka events to three dedicated STOMP WebSocket topics (raw readings, windowed averages, alerts), enabling selective real-time subscriptions; managed schema with Flyway and ddl-auto=validate.",
      "Exposed REST endpoints for submitting readings, querying per-sensor statistics, and updating admin-defined alert thresholds; used separate dev/prod Spring profiles with environment-variable-driven configuration.",
    ],
  },
  {
    title: "Real-Time Leaderboard Dashboard",
    date: "Mar 2026",
    techStack: [
      "Spring Boot",
      "Apache Kafka",
      "Redis",
      "PostgreSQL",
      "STOMP WebSocket",
    ],
    githubUrl: "https://github.com/RewanshChoudhary/Real-Time-DashBoard",
    description: [
      "Designed a dual consumer-group Kafka fan-out separating durable PostgreSQL persistence from Redis leaderboard updates, enabling independent scaling of each layer.",
      "Used Redis Sorted Sets (ZINCRBY, ZREVRANGE) for atomic O(log N) score accumulation and top-N queries; validated the full pipeline with a scheduled producer at 2,000 events/sec and delivered live updates over STOMP WebSocket.",
      "Published leaderboard change events to a dedicated Kafka leaderboard-topic for downstream fan-out, enabling analytics, notifications, or reward systems to subscribe independently without modifying existing producer/consumer code.",
    ],
  },
  {
    title: "DevSOC'26 — CodeChef-VIT Backend",
    date: "Dec 2025 – Jan 2026",
    techStack: ["Golang", "PostgreSQL", "Docker", "Redis"],
    liveUrl: "https://devsoc.codechefvit.com",
    description: [
      "Contributed to the backend of the DevSOC'26 hackathon platform by implementing 10+ REST APIs for user, team, idea, and submission workflows using the Echo framework.",
      "Built cursor-based pagination for scalable listing endpoints and CSV import/export utilities for administrative workflows on a production event management platform.",
    ],
  },
];

export const skillsData = {
  Languages: ["Java", "Python", "C++"],
  Databases: ["PostgreSQL", "PostGIS", "Redis"],
  "Frameworks & Tools": [
    "Spring Boot",
    "Spring Data JPA",
    "Apache Kafka",
    "Docker",
    "Git",
    "Maven",
    "Postman",
    "Linux/Zsh",
    "Neovim",
  ],
  Libraries: ["Lombok", "Spring Web", "Jackson"],
} as const satisfies Record<string, readonly string[]>;
