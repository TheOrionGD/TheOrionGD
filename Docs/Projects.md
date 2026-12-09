# Project Reports — Undergraduate Degree Portfolio

---

## 1. Jotvibekx

Jotvibekx is a multi-module AI agent curriculum and engineering showcase designed to document a progressive five-day journey from foundational AI agent concepts and vibe coding to spec-driven, production-grade agentic systems. It addresses the gap between rapid AI prototyping and production reliability by providing five hands-on daily modules (`D1`–`D5`) alongside an interactive browser-based learning journal (`Journal.html`) for AI engineers, students, and builders.

The frontend is developed using React 19, TypeScript, Vite, Tailwind CSS, and `motion` for the Day 1 Atmospheric Simulator and Day 5 `AuditSentry_frontend` compliance portal, paired with `Journal.html`. The visual system incorporates an interactive day-by-day layout, reflective sections, and process-flow diagrams to deliver a consistent experience across modern web browsers.

The application's core functionality includes the Day 1 Atmospheric Particle Simulator (`@google/genai`), Day 2 Skyhook Google Drive OAuth2 uploader, Day 3 Zephyr Weather Assistant with reusable Antigravity skills, Day 4 VibeCarapace security shield and evaluation suite, and Day 5 AuditSentry expense compliance portal. These modules enable users to trace how vibe coding evolves into tool interoperability, reusable skills, threat modeling, and spec-driven production services.

The backend architecture utilizes Python, Google ADK (`google-adk`), FastAPI, and the A2A SDK to handle agent orchestration, tool execution, and compliance workflows. Data and artifacts are managed through Google Drive APIs, evaluation datasets (`eval_set_1.evalset.json`), and structured markdown/JSON specs, with OpenTelemetry tracing and Google GenAI providing observability and LLM intelligence.

The system incorporates OAuth2 (`google-auth-oauthlib`), `.pre-commit-config.yaml` hooks, `threat_model.md` guardrails, and `security.py` validation to protect agent workflows and enforce security boundaries. Performance and reliability are maintained through unit/integration/eval test suites, Docker containerization, and Terraform/HCL infrastructure configurations.

The platform is intended for AI engineers, students, and builders, providing a complete, verifiable blueprint for moving from "vibes to production." Its modular architecture supports future extensions such as additional agent skills, expanded evaluation benchmarks, and cloud-native deployments.

---

## 2. Echovexel

Echovexel is a full-stack AI meeting intelligence and institutional memory platform designed to convert raw meeting audio and reports into a structured, queryable relational knowledge graph. It addresses the loss of organizational context in unindexed recordings by providing automated transcription, semantic search, and action-item extraction for engineering teams, product organizations, and enterprise operators.

The frontend is developed using React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber (`Scene3D.tsx`), and Lucide icons, implementing a collapsible sidebar (`Sidebar.tsx`), floating `AICompanion` widget, `EntityGraph`, `DeltaAudit`, and `SynapseHub` views. The visual system incorporates a dark-themed command cockpit with mobile drawer support (`isSidebarOpenOnMobile`) to deliver a consistent user experience across desktop and mobile devices.

The application's core functionality includes live browser audio recording (`AudioRecorder.tsx`), audio/report ingestion (`CreateMeeting.tsx`), semantic search, and conversational Q&A (`ChatWithNotes.tsx`). These modules enable users to capture spoken decisions, inspect interactive waveforms and entity graphs, and query historical meeting context.

The backend architecture utilizes Express 4 (TypeScript) in `backend/` (`MeetingsController.ingest`, `logs.routes.ts`) to handle ingestion, API routing, and audit logging. Data is managed through MongoDB via Mongoose with an automatic in-memory and `localStorage` fallback when offline. Hugging Face Whisper (`openai/whisper-large-v3`), `sentence-transformers/all-MiniLM-L6-v2`, Groq (`llama-3.1-8b-instant`), and Google Gemini (`gemini-3-flash-preview`) provide transcription, vector embeddings, and structured extraction.

The system incorporates explicit consent workflows, compliance vault auditing (`ComplianceVault`), and structured logging to protect meeting data and enforce access boundaries. Performance is optimized through dual-mode persistence and asynchronous ingestion pipelines.

The platform is intended for engineering teams, operations leads, and knowledge workers, providing searchable institutional memory and automated decision tracking. Its modular architecture supports future extensions such as additional LLM providers, deeper CRM/issue-tracker integrations, and enterprise SSO.

---

## 3. Texnlporx

Texnlporx is a modular Python NLP library and command-line tool designed to explore unstructured text through classical natural language processing analysis. It addresses the effort of inspecting raw text by providing a configurable local pipeline for sentiment, entities, keywords, readability, topics, summaries, and statistics for students and developers.

The frontend consists of an interactive terminal prompt (`main.py`) alongside a separate static HTML, CSS, and JavaScript browser demonstration (`web_gui/index.html`). The visual system in `web_gui/` incorporates a dark interface with gradient accents, cards, and terminal-style output to illustrate sample results across desktop and mobile viewports.

The application's core functionality includes text-analysis pipeline execution (`NLPPipeline`), multi-format file loading (`TXT`, `CSV`, `JSON`, `PDF` via `FileLoader`), configurable keyword/topic/summarization settings, and n-gram/caching support. These modules enable users to analyze strings or files locally via `analyze_text` and `analyze_file` and inspect structured `AnalysisResult` dataclasses.

The backend architecture utilizes a modular Python package (`text_insight`) with no external web server or database dependencies. Data is managed locally in memory and via file-system inputs/outputs, with optional caching for repeated runs.

The system operates entirely offline with local execution, avoiding external API calls or remote data transmission. Performance is optimized through configurable preprocessing and result caching.

The platform is intended for students and developers learning classical NLP workflows, providing a clean, self-contained educational toolkit. Its modular architecture supports future extensions such as additional language processors, custom tokenizers, and live API bindings.

---

## 4. Anomkorx

Anomkorx is an AI-driven Network Intrusion Detection System (IDS) and SIEM/SOAR platform designed to detect anomalous network traffic, ingest security alerts, correlate incidents, and stream live telemetry. It addresses the inability of signature-only IDS tools to catch zero-day attacks by providing unsupervised ML anomaly scoring alongside Snort 3 ingestion for security analysts and SOC operators.

The frontend is developed using React 19, Vite, Tailwind CSS (`tailwindcss@^3.4.19`), React Router, Recharts (`AnomalyChart.jsx`), and Lucide icons (`IncidentTable.jsx`, `AlertsPage.jsx`, `IncidentsPage.jsx`). The visual system incorporates a dark SOC-oriented dashboard with sidebar/header navigation to deliver a consistent experience across desktop and mobile browsers.

The application's core functionality includes real-time and batch network anomaly detection, Snort 3 alert ingestion, live WebSocket telemetry streaming (`/ws/analyze`), and incident triage. These modules enable analysts to monitor suspicious IPs, inspect anomaly charts, and manage security incidents in real time.

The backend architecture utilizes Python FastAPI (`back-end/api/main.py`) alongside asynchronous background workers (`analysis-worker`, `soar-worker`, `snort-bridge`). Data is managed through dual-database persistence in PostgreSQL (`init.sql`) and MongoDB, paired with Kafka, Redis, and Elasticsearch for event streaming and indexing. Scikit-Learn (`IsolationForest` and `scaler.joblib`) provides unsupervised ML anomaly detection.

The system incorporates JWT authentication (`/token`, `/users/`), role-based access control (RBAC), and analyst-level route guards (`allow_analyst`) to protect SOC operations. Performance is optimized through asynchronous workers, distributed streaming, and Docker Compose orchestration.

The platform is intended for SOC operators, security analysts, and cybersecurity researchers, providing unified threat scoring and human-in-the-loop triage. Its modular architecture supports future extensions such as automated SOAR containment playbooks and additional ML detectors.

---

## 5. walmerklx

walmerklx is a zero-trust cryptographic security framework and desktop console designed to govern autonomous AI agent swarms. It addresses the chain-of-custody and ambient-credential risks of multi-agent systems by providing workload identity, decentralized information-flow control (DIFC), and a hashed audit ledger for security engineers and agent governance researchers.

The frontend is developed using Electron and React (`SOFTWARES/WalmerklxClient`) with 14 operational screens covering setup, overview, agents, topology, connections, policy, identity, attacks, provenance, SOAR, configuration, audit, diagnostics, and settings. The visual system incorporates a dark/light liquid-glass theme with slate/steel-blue palettes and crimson security accents for desktop environments.

The application's core functionality includes cryptographic workload identity, DIFC policy evaluation, DLP/prompt-injection guardrails, and SOAR containment/attack simulation. These modules enable operators to inspect agent topology, enforce tool-clearance policies, and review Merkle-DAG provenance.

The backend architecture utilizes a FastAPI security sidecar (port 8002) and a Google ADK multi-agent playground (port 8000). Data is managed through SQLite and MongoDB for provenance and audit ledgers, with WebAssembly sandboxing and loop/rate-limit controls providing runtime isolation.

The system incorporates capability validation, secrecy/integrity labels, trust scoring, revocation checks, and tamper-evident hashed audit logs to enforce zero-trust boundaries across agent-to-agent and agent-to-tool calls.

The platform is intended for security engineering, agent governance research, and local laboratory demonstrations, providing verifiable observability and policy enforcement. Its modular architecture supports future extensions such as distributed cloud sidecars and custom policy plugins.

---

## 6. UNIMESHZK

UNIMESHZK is a cross-platform mobile safety and mutual-assistance platform designed to help people discover and assist nearby peers while limiting disclosure of personal and location data. It addresses personal safety and emergency coordination challenges by providing privacy-preserving proximity matching and real-time peer communication for individuals seeking or offering local assistance.

The frontend is developed using React Native (`0.86`) for Android and iOS clients, paired with a Vite-powered public landing page. The visual system incorporates a safety-focused mobile UI with clear emergency controls and responsive layouts across mobile and web devices.

The application's core functionality includes privacy-aware proximity discovery, short-lived trust capsules, timed safety journeys/guards, and emergency tools (fake-call support, hazard reporting, emergency contacts, and offline emergency actions). These modules enable requesters and nearby responders to coordinate safely without exposing persistent identity or exact location trails.

The backend architecture utilizes TypeScript and Fastify 5 with REST and WebSocket signaling services. Data is managed through MongoDB, supporting structured lifecycle event logging and capsule management, while cryptographic device identity and BCH-based spatial matching concepts power privacy-preserving discovery.

The system incorporates temporary cryptographic authorization, selective disclosure, and auditable lifecycle events to protect user privacy and discourage fraudulent behavior.

The platform is intended for individuals needing timely local assistance and nearby responders, providing practical personal safety workflows. Its modular architecture supports future extensions such as broader municipal emergency integrations and offline mesh relays.

---

## 7. Acktelmx

Acktelmx is a consent-first GPS telemetry, real-time WebSocket monitoring, and multi-portal device tracking platform designed to give device owners explicit control over location sharing. It addresses privacy concerns in silent tracking tools by providing tokenized opt-in enrollment and immediate consent revocation for tracking operators and device owners.

The frontend is developed using a static HTML5/CSS3 Progressive Web App (PWA) with separate Operator and Device Owner portals (`frontend/operator/`, `frontend/owner/`, `frontend/enrollment/`) plus a JavaFX 17 desktop dashboard (`AcktelmxDashboard.java`). The visual system incorporates custom CSS3 styling, a PWA manifest (`manifest.json`), and a service worker (`sw.js`) across desktop and mobile devices.

The application's core functionality includes tokenized tracking requests (link/QR), live GPS coordinate ingestion, circular Haversine geofencing with breach alerts, and an encrypted operator vault (`/vault/<module>`). These modules enable operators to monitor live coordinates over `/ws` while device owners can inspect or revoke consent at any time.

The backend architecture utilizes Python `3.11.8` and Flask `2.3.3` with Flask-Sock (`/ws`) to handle REST and WebSocket telemetry. Data is managed through MongoDB (`acktelmx`), including an immutable `consent_audit_logs` collection, while Groq AI proxy and SMTP/Twilio/SMS services provide AI assistance and notifications.

The system incorporates dual-role JWT authentication (`OPERATOR` and `DEVICE_OWNER`), dedicated route guards, and Fernet symmetric encryption for sensitive operator records.

The platform is intended for fleet operators and device owners requiring regulatory-compliant, consent-driven spatial tracking. Its modular architecture supports future extensions such as automated CI/CD test suites and additional notification channels.

---

## 8. Paskrypan

Paskrypan is a browser-based password security application developed during an Adaovi cybersecurity internship to help users evaluate password strength and check breach exposure privately. It addresses credential hygiene risks by providing client-side entropy/crack-time estimation, cryptographic password generation, and k-anonymity breach lookups for individual users, students, and developers.

The frontend is developed using vanilla HTML5, CSS3, and JavaScript (ES6+) with browser APIs. The visual system incorporates a clean, responsive static web interface that runs directly in any modern desktop or mobile browser without a build step.

The application's core functionality includes password strength and entropy analysis, approximate crack-time estimation, guaranteed-category random password generation, and Have I Been Pwned (HIBP) breach checking. These modules enable users to test, generate, and copy strong passwords locally.

The architecture is 100% client-side with no backend server or database required. External integration is limited to HIBP Pwned Passwords range queries using a SHA-1 prefix.

The system incorporates `window.crypto.getRandomValues` for cryptographic randomness and HIBP k-anonymity range lookup so the full password is never transmitted over the network.

The platform is intended for individual users, students, and cybersecurity learners, providing a fast, privacy-preserving credential hygiene utility. Its static architecture supports easy hosting on any web server or local filesystem.

---

## 9. VigilCage

VigilCage is a sandboxed, self-limiting endpoint capture, blue-team remediation, and automated verification toolkit built with Python 3.10+ for isolated Windows virtual machines. It addresses the need for safe, repeatable defensive cybersecurity labs by providing controlled telemetry capture and deterministic remediation playbooks for blue-team analysts and learners.

The interface is a Python-based CLI and lab automation workflow designed for isolated Windows VM environments. It structures capture, remediation, and verification steps into clear, auditable terminal outputs.

The application's core functionality includes volatile endpoint state capture, running process and network artifact collection, deterministic threat remediation, and automated post-remediation verification checks. These modules enable analysts to practice endpoint forensics and confirm system integrity safely.

The backend architecture utilizes Python 3.10+ standard and Windows-compatible system libraries with strict self-limiting execution guardrails to prevent unintended host impact. Data is stored as local forensic artifacts and verification logs.

The system incorporates strict sandboxing boundaries and non-destructive verification checks to ensure lab safety.

The platform is intended for blue-team analysts, cybersecurity interns, and lab researchers, providing an auditable endpoint forensics workflow. Its modular Python structure supports future extensions such as additional remediation playbooks and SIEM export formats.

---

## 10. Facivestx

Facivestx is an offline-first EdgeAI biometric identity verification and workforce attendance platform developed for NHAI Innovation Hackathon 7.0. It addresses proxy attendance and connectivity drops at remote highway construction sites by providing client-side facial recognition and liveness verification for field supervisors, site administrators, and workforce operators.

The frontend is developed using React 19, Vite 8, Tailwind CSS `4.3.0`, `react-webcam`, `react-leaflet`, and `i18next`, packaged as an installable PWA (`vite-plugin-pwa`). The visual system incorporates a responsive, multi-language interface across mobile tablets and desktop browsers.

The application's core functionality includes zero-network facial biometric verification (MediaPipe and `@vladmandic/face-api`), IndexedDB (`idb`) offline caching, multi-site geofencing, and PDF/Excel reporting. These modules enable supervisors to capture attendance offline and sync automatically when connectivity returns.

The backend architecture utilizes NestJS 11 (`backend/`) and a Python FastAPI biometrics microservice (`biometrics_service/`). Data is managed through dual-database persistence in PostgreSQL (Prisma `7.8.0`) and MongoDB (Mongoose `9.6.3`), with Socket.io for real-time updates and Groq SDK / Cloudinary for analytics and media.

The system incorporates anti-spoofing (`antispoof.py`), PPE detection (`ppe_detector.py`), trust scoring (`trust_engine.py`), and risk analysis (`risk_engine.py`) to prevent identity fraud.

The platform is intended for remote infrastructure and construction teams, providing tamper-proof, offline-capable biometric attendance. Its modular microservice architecture supports future extensions such as hardware turnstile integrations.

---

## 11. Fenceminuq

Fenceminuq is a multi-tenant biometric workforce intelligence and geofenced attendance platform built with NestJS, React, and Python FastAPI. It addresses enterprise attendance verification and location compliance by combining facial biometric matching with geofenced check-in validation for HR teams and operations managers.

The frontend is developed using React (`frontend/`), providing attendance dashboards, anomaly alerts, and workforce reporting views across desktop and mobile browsers.

The application's core functionality includes geofenced boundary validation, live facial biometric check-in, shift schedule management, and real-time attendance analytics. These modules enable employees to check in securely while supervisors monitor compliance.

The backend architecture utilizes a NestJS API gateway (`backend/`) and a Python FastAPI facial recognition microservice (`biometrics_service/`). The NestJS gateway orchestrates multi-tenant organization rules and attendance logs while routing biometric frames to FastAPI.

The system incorporates multi-tenant isolation, liveness verification, and role-based access controls to protect biometric and attendance records.

The platform is intended for enterprise HR and operations teams, providing accurate, fraud-resistant workforce attendance tracking. Its decoupled service architecture supports future extensions such as payroll integrations.

---

## 12. Argovisum

Argovisum is a Mixed Reality (AR) algorithm visualizer and gamified computer science learning platform developed by Team IDIAN FUTURE. It addresses the abstract nature of algorithms by projecting interactive 3D representations into physical space alongside synchronized code tracing for computer science students and educators.

The frontend is developed using native Android Kotlin (`2.2.10`), Jetpack Compose, and SceneView AR (`2.2.1`) / ARCore (`:app`), plus a Kotlin Multiplatform shared module (`:shared`) and a static conceptual landing page (`landing-page/`).

The application's core functionality includes markerless 3D AR algorithm visualization, step-by-step code tracing with Big-O formula overlays, an interactive code sandbox, and gamified quizzes with XP, levels, and tiered badges. These modules enable learners to manipulate 3D data structures in physical space and track study progress.

The backend architecture utilizes Node.js, Express (`4.19.2`), and MongoDB (`Mongoose 8.4.1`) in `server/`. Offline-first persistence on Android is handled via Room (`AppDatabase`) and WorkManager (`SessionSyncWorker`) with Hilt and Retrofit.

The system incorporates JWT authentication middleware and structured repository/use-case layers to secure user progress and leaderboard data.

The platform is intended for computer science students and educators, bridging theoretical algorithms with spatial, experiential learning. Its KMP shared module supports future extensions to iOS and additional algorithm packs.

---

## 13. Scholmsai

Scholmsai is an adaptive AI-powered learning management system (LMS) developed as a college course-end semester project. It addresses static, one-size-fits-all course delivery by providing role-based dashboards and Google Gemini-powered learning assistance tailored to student preferences for students, instructors, and administrators.

The frontend is developed using React 19, Vite, and TypeScript, implementing separate dashboards for students, instructors, and administrators with responsive layouts across desktop and mobile browsers.

The application's core functionality includes course creation and lesson delivery, enrollment and progress tracking, adaptive AI lesson/quiz generation based on learning style and pacing preferences, and student-instructor chat. These modules enable learners to receive personalized tutoring and earn completion certificates.

The backend architecture utilizes Express and MongoDB via `dataService`, with an automatic `localStorage` fallback when the backend is unavailable. Google GenAI powers adaptive summaries, quizzes, recommendations, and voice tutoring.

The system incorporates role-based access separation across student, instructor, and admin workflows and resilient dual-mode persistence.

The platform is intended for academic courses and educational institutions, providing a self-contained, AI-assisted LMS. Its modular architecture supports future extensions such as LTI integration and expanded analytics.

---

## 14. Scholragx

Scholragx is a full-stack AI academic research assistant designed for document ingestion, semantic retrieval, analysis, and RAG chat. It addresses the manual effort of reading and synthesizing academic papers by providing multi-source extraction and citation-grounded Q&A for university students and researchers.

The frontend is developed using React, TypeScript, and Vite (`frontend/`), providing a responsive research workspace for uploading PDFs, submitting URLs, pasting text, and comparing documents.

The application's core functionality includes PDF/URL/text ingestion, text chunking, session-scoped semantic search, document comparison, and RAG-based conversational chat. These modules enable researchers to query uploaded literature and receive grounded answers.

The backend architecture utilizes a Python FastAPI service behind an Express/TypeScript development gateway. Data is managed through MongoDB for document metadata and persistent ChromaDB for vector embeddings, with Groq and Google Gemini powering analysis and chat.

The system incorporates session-scoped isolation via `X-Session-ID` headers and local/provider extraction fallbacks for reliable document processing.

The platform is intended for students and academic researchers, reducing the time required to index and interrogate research literature. Its modular architecture supports future extensions such as user authentication and multi-user shared workspaces.

---

## 15. Trifstudx

Trifstudx Agent is an educational AI study coach developed as a Kaggle capstone submission for the AI Agents: Intensive Vibe Coding Capstone Project. It addresses passive study habits by turning uploaded learning materials and quiz results into a reviewable, personalized study plan for students, teachers, and parents.

The frontend is developed using React for the student workspace (home, upload, document analysis, quiz setup, quiz, results, study plan, sessions) alongside a FastAPI-rendered teacher/moderator dashboard.

The application's core functionality includes LLM-generated multiple-choice quizzes grounded in uploaded study material, deterministic subtopic weakness scoring, structured 7-day study plan generation, and Human-in-the-Loop (HITL) review for flagged inputs and pending plans.

The backend architecture utilizes Python, Google Agent Development Kit (ADK), and FastAPI, integrating document retrieval and LLM orchestration to compose the assess-diagnose-plan learning loop.

The system incorporates HITL security and plan-approval checkpoints so teachers or parents can review, request changes, or reject generated plans before delivery.

The platform is intended for students and educators/parents, providing targeted practice and accountable AI study coaching. Its modular ADK architecture supports future extensions such as multi-tenant classroom deployment.

---

## 16. Enticlinx

Enticlinx (`v6.4.7`) is a full-stack clinical AI and data platform designed for NLP entity extraction, ICD-11 semantic search, and role-based clinical workflows. It addresses manual medical coding and audit overhead by combining local vector similarity search with AI-assisted entity extraction for clinical teams, medical coders, and auditors.

The frontend is developed using React 18, TypeScript, Vite 6, and Tailwind CSS 4 (`frontend/`), providing real-time WebSocket updates, analytics dashboards, and structured review views.

The application's core functionality includes clinical note ingestion, medical entity extraction, local ICD-11 semantic lookup, and multi-role review and audit trails. These modules enable coders and clinicians to validate ICD-11 mappings efficiently.

The backend architecture utilizes Python FastAPI (`backend/main.py`) with asynchronous job processing and Prometheus metrics (`/metrics`). Data is managed through a pre-built local FAISS vector index (`icd_index.faiss`) and NumPy embeddings (`icd_embeddings.npy`) over `icd11_codes.csv`, alongside MongoDB (`database/mongodb.py`).

The system incorporates granular role-based access control across 7 clinical and administrative roles (`admin`, `doctor`, `nurse`, `auditor`, `coder`, `staff`, `patient`) and structured audit logging.

The platform is intended for healthcare data administrators, medical coders, and clinical auditors, providing fast, auditable ICD-11 coding workflows. Its modular architecture supports future extensions such as HL7/FHIR EHR integrations.

---

## 17. Iriskredx

Iriskredx is a full-stack, multi-tenant corporate credit risk intelligence and underwriting platform. It addresses fragmented loan evaluation workflows by centralizing loan intake, financial data ingestion, AI-assisted risk scoring, and scenario simulation for credit officers, underwriters, and financial institutions.

The frontend is developed using React 19, TypeScript, Vite, and Tailwind CSS v4, providing interactive risk exploration, confidence meters, timeline tracking, what-if scenario simulators, and credit memo previews.

The application's core functionality includes corporate loan application intake, financial/external data source ingestion, explainable risk analysis, and auditable underwriting decision recording.

The backend architecture utilizes Express 4 (Node.js) to handle risk engine APIs and multi-tenant routing. Data is managed through MongoDB, with Google GenAI / Groq providing AI-assisted risk analysis and credit memo generation.

The system incorporates Firebase Authentication and multi-tenant role-based access control (`super_admin`, `tenant_admin`, `underwriter`, `credit_officer`) enforced via `x-tenant-id`, `x-user-role`, and `x-user-uid` headers.

The platform is intended for corporate credit teams and underwriters, providing explainable risk visibility and structured governance. Its modular architecture supports future extensions such as automated bureau integrations.

---

## 18. Cadenvorx

Cadenvorx (`v0.1.0`) is a multi-tenant, AI-assisted engineering workspace platform designed to coordinate engineering and data-processing tasks. It addresses unstructured project tracking by combining 8-role RBAC, skill-based auto-assignment, AI agents, and a sandboxed code validation runner for engineering teams and QA reviewers.

The frontend is developed using Next.js 16 (App Router), React 19, and Tailwind CSS, featuring Kanban boards (`kanban/page.tsx`), an interactive `SandboxTerminal` component, and Clerk login views.

The application's core functionality includes an 8-stage task lifecycle (`TODO` to `COMPLETED`/`BLOCKED`) across 6 categories, skill-based XP progression and auto-assignment, AI triage/reassignment/documentation agents (`perceive`, `reason`, `act`), and sandboxed code validation.

The backend architecture utilizes tRPC 11 (`/api/trpc/[trpc]`) and Prisma 5 on PostgreSQL, with the Vercel AI SDK powering agent workflows.

The system incorporates Clerk authentication middleware (`src/middleware.ts`), multi-tenant workspace isolation, and 8-role RBAC across API procedures and routes.

The platform is intended for engineering teams, QA reviewers, and workspace administrators, providing structured task governance and automated workload balancing. Its modular architecture supports future extensions such as live container sandboxes.

---

## 19. Ofradeskx

Ofradeskx is a full-stack, multi-tenant SaaS ecosystem for university campus placements, mentorship, wellness, and AI-driven applicant tracking (ATS). It addresses fragmented campus recruiting by unifying placement drives, resume parsing, and mentorship tracking for universities, students, recruiters, and placement officers.

The frontend is developed using modular web application views (`app/`) supporting distinct role-based portals for students, recruiters, placement officers, department coordinators, mentors, and interview evaluators.

The application's core functionality includes automated resume parsing, candidate-to-role matching, interview scheduling, placement drive management, and student wellness/mentorship tracking.

The backend architecture utilizes modular `services/` to handle multi-tenant placement logic, ATS scoring, and institutional workflows.

The system incorporates multi-tenant isolation and role-based portal separation to protect student and recruiter data across institutions.

The platform is intended for universities and campus career centers, providing an end-to-end placement and mentorship hub. Its modular architecture supports future extensions such as alumni networking and employer analytics.

---

## 20. Veltroglos

Veltroglos is a browser-based AI language workspace designed for real-time text translation, sentiment analysis, speech transcription, and conversational voice interaction. It addresses literal translation gaps by pairing translation with tone, sentiment, and quality indicators for language learners, translators, and multilingual teams.

The frontend is developed using React 19 and TypeScript as a single-page application, providing text, voice, translation history, project folders, file management, analytics, and configurable appearance views.

The application's core functionality includes multi-language text translation with style selection, sentiment and tone analysis, speech transcription, and conversational voice mode.

The backend architecture utilizes MongoDB-backed API routes designed for Vite development and Vercel deployment, while Groq services power translation, sentiment insight, and voice AI features.

The system incorporates account authentication screens and workspace record persistence to organize user translation history and project files.

The platform is intended for language learners, translators, and cross-language communicators, providing an all-in-one AI communication hub. Its modular architecture supports future extensions such as custom glossaries and team workspaces.

---

## 21. Bartexova

Bartexova (`v2.0.0`) is a direct peer-to-peer skill trading and 3-pathway empowerment platform available on Web and Android. It addresses barriers to skill acquisition by enabling users to exchange skills directly without monetary intermediaries for learners and community members.

The frontend is developed using a responsive web client paired with Android packaging via Capacitor 7, providing skill discovery, profile management, and session coordination views.

The application's core functionality includes skill profile publishing, complementary learner matching, real-time messaging and notifications, and milestone tracking across three empowerment pathways.

The backend architecture utilizes Fastify 5, MongoDB, and Socket.IO to handle REST APIs, real-time chat/session updates, and persistent user portfolios.

The system incorporates user authentication and structured exchange state management to ensure reliable peer-to-peer coordination.

The platform is intended for learners and skill-sharers, providing an accessible, cashless community learning ecosystem. Its cross-platform architecture supports future extensions such as verified skill badges.

---

## 22. Reqtracev

Reqtracev is a native Android enterprise software lifecycle and bidirectional traceability platform built with Kotlin and Gradle. It addresses requirement drift in software projects by mapping high-level business requirements to technical specifications, test cases, and release artifacts for engineering and QA teams.

The frontend is developed as a native Android application using Kotlin, providing structured mobile views for browsing requirements, specifications, and release coverage.

The application's core functionality includes requirement-to-artifact mapping, bidirectional impact analysis (downstream to affected modules and upstream from defects), and release coverage tracking.

The backend/data layer is structured within the Android application architecture to manage requirement graphs and traceability links locally.

The platform is intended for engineering and QA teams, providing audit-ready traceability across release cycles. Its modular Android architecture supports future extensions such as Jira/GitHub sync.

---

## 23. Festnovex

Festnovex is a real-time, multi-round technical event and coding competition platform designed for symposiums and hackathons. It addresses competition integrity and scoring delays by providing proctoring safeguards and live leaderboards for event organizers and participants.

The frontend is developed using React (`client/`), providing role-based portals for organizers and participants, problem-set views, and live leaderboard displays.

The application's core functionality includes symposium registration, multi-round problem delivery, isolated participant submission handling, proctoring checks, and real-time leaderboard updates.

The backend architecture utilizes Express and MongoDB (`server/`) to manage event state, participant isolation (preventing false round completions), and submission persistence.

The system incorporates role-based portal separation and submission isolation rules to protect competition fairness.

The platform is intended for college symposiums and hackathon organizers, providing a reliable, real-time competition runtime. Its modular architecture supports future extensions such as automated code-execution sandboxes.

---

## 24. Lumikernx

Lumikernx is a lightweight, pure-C embedded database management system (DBMS) with JSON persistence, indexing, and an interactive CLI. It addresses the need for a zero-dependency local database engine in Windows/MinGW-w64 environments for systems programmers and learners.

The interface is a menu-driven interactive terminal CLI (`src/main.c`, `src/cli.c`) accompanied by a static HTML/CSS promotional showcase (`landing.html`).

The application's core functionality includes in-memory table, record, and constraint management, custom query parsing (`src/parser.c`), indexing (`src/index.c`), transactions (`src/transaction.c`), and backup/export/import (`src/backup.c`).

The backend/engine architecture is built in pure C (`lumikernx.exe`) with zero third-party runtime dependencies, using a custom JSON I/O layer (`src/json_io.c` persisting to `database.json`) and a Windows-native `SRWLOCK`/`CreateThread` `pthread.h` wrapper (`include/pthread.h`).

The system incorporates a dedicated security module (`src/security.c`) and thread-safe locking primitives to protect concurrent table operations.

The platform is intended for systems programming students and embedded tool builders, providing a self-contained relational-style C engine. Its modular C architecture supports future extensions such as B-tree disk paging.

---

## 25. Operiedgx

Operiedgx is an interactive React and Express prototype for unified shop-floor intelligence, bridging edge IoT telemetry with MSME credit and underwriting decisions. It addresses the gap between factory-floor operations and bank financing by translating ESG, GST, EV, and safety signals into underwriting profiles for MSMEs and lenders.

The frontend is developed using React (`src/`), providing interactive operational dashboards and underwriting workflow views.

The application's core functionality includes shop-floor telemetry aggregation, MSME ESG and GST compliance tracking, EV fleet readiness monitoring, workplace safety metrics, and bank-underwriting workflows.

The backend architecture utilizes Express to serve prototype APIs and coordinate telemetry-to-credit workflows, with structured project documentation maintained in `PRD.md` and `DESIGN.md`.

The platform is intended for MSME operators and bank underwriters, providing unified visibility into operational health and creditworthiness. Its modular architecture supports future extensions such as live MQTT/IoT broker ingestion.

---

## 26. Queuslatx

Queuslatx is a lightweight C-based command-line seat booking and priority waiting list management system. It addresses manual reservation tracking by using explicit pointer-based data structures (`SeatList` and `BookingQueue`) for terminal operators.

The interface is an interactive 11-option terminal menu (`src/main.c`) supporting seat availability checks, booking, cancellation, editing, seating charts, and waitlist viewing.

The application's core functionality includes dynamic seat inventory management via a singly linked list, VIP-prioritized FIFO waiting list promotion, passenger search, and CSV report export.

The backend/engine architecture is written in pure C (`stdio.h`, `stdlib.h`, `string.h`, `stdbool.h`) with zero external dependencies, persisting state to local `.dat` files (`bookings.dat` and `waitlist.dat`).

The platform is intended for terminal environments and C data-structures learners, providing a fast, compiled reservation utility. Its modular C structure supports future extensions such as multi-event schedules.

---

## 27. Hostelvor

Hostelvor is a role-based desktop hostel management system built with Python, Tkinter, and MySQL, paired with an interactive web presentation simulator. It addresses manual hostel administration by digitizing attendance, outpass auditing, and student registration for hostellers and wardens.

The frontend is developed using Python Tkinter (`app/homepage.py`, `hosteller_dashboard.py`, `warden_dashboard.py`) with a shared Slate/Indigo/Emerald palette (`gui_helper.py`), alongside a zero-dependency HTML/CSS/JS web simulator (`landing/`).

The application's core functionality includes role-based login and registration, daily attendance logging (`P`, `A`, `L`), outpass request submission and warden approval/rejection (`Pending`, `Approved`, `Rejected`), and summary reporting.

The backend/data layer utilizes `mysql-connector-python` connected to a local MySQL database (`gd_hms`), while the `landing/` web showcase simulates workflows using client-side mock state.

The system incorporates role-based access control separating Hosteller and Warden capabilities across dedicated dashboard windows.

The platform is intended for campus hostel administration and DBMS academic evaluation, providing a clean dual-surface management system. Its modular structure supports future extensions such as live web-to-MySQL API synchronization.

---

## 28. Timatendx

Timatendx Workforce is a lightweight Java and MySQL attendance management system for marking and reviewing daily student records. It addresses duplicate attendance entries by using date-scoped batch replacement transactions for classroom and institutional administrators.

The frontend is developed using static HTML, responsive CSS, and AngularJS `1.8.2` (`src/main/webapp/index.html`), providing a browser-based roster and attendance history view.

The application's core functionality includes viewing a student roster, assigning `Present` or `Absent` status for a selected date, submitting the complete batch atomically, and filtering attendance history.

The backend architecture utilizes Java 21, the Java Servlet API `4.0.1`, DAO classes, and JDBC persistence packaged as a Maven WAR for Apache Tomcat, backed by a MySQL 8.0-compatible database.

The system incorporates database constraints and single-transaction delete-and-insert replacement logic to prevent duplicate student rows for the same date.

The platform is intended for courses, classrooms, and small institutional rosters, providing a compact three-tier Java web application. Its modular DAO/Servlet structure supports future extensions such as CSV/PDF attendance exports.

---

## 29. Mobitraxv

Mobitraxv (GODFREY — Mobile Tracking System) is a Java desktop application for public IP metadata lookup and opt-in browser geolocation. It addresses network education and consent-aware geolocation by demonstrating IPv4/IPv6 inspection without covert tracking for students and technical users.

The frontend is developed using Java Swing, providing a custom desktop interface for IP input, local interface inspection, and session history viewing, paired with an opt-in OpenStreetMap/Leaflet browser workflow.

The application's core functionality includes IPv4/IPv6 input validation, public network metadata retrieval via the `ipwho.is` HTTPS service, active non-loopback local interface detection, and lookup result export.

The architecture is a standalone Java desktop application with no backend server, storing lookup history strictly in the active session.

The system incorporates explicit user-consent boundaries for browser geolocation and clear error communication for invalid IP inputs.

The platform is intended for students and technical users exploring network metadata and geolocation permissions. Its modular Swing structure supports future extensions such as DNS/WHOIS lookup tabs.

---

## 30. Chirogexv

Chirogexv (`v2.5.3`) is a multimodal hand-gesture and voice-controlled desktop automation system ("Control Without Contact"). It addresses hands-free accessibility and spatial desktop interaction by combining webcam hand tracking and local speech-to-command processing for desktop users.

The frontend is developed using React 19, Vite 8, and Three.js (`Frontend/`), providing a 3D-enhanced control dashboard for live monitoring, gesture training, voice command management, and settings customization.

The application's core functionality includes real-time hand-gesture cursor control, local wake-word and voice-command recognition, custom keyboard/application shortcuts, and OS-level input automation via PyAutoGUI.

The backend architecture utilizes Python and FastAPI (`python/gui_server.py`) with Pydantic v2 validation, MediaPipe (`hand_landmarker.task`) and OpenCV for vision, and PyTorch + Hugging Face `transformers` for local speech inference, storing settings in persistent JSON config.

The system incorporates local-only ML inference (no cloud speech APIs) and explicit camera/microphone permission coordination.

The platform is intended for Windows desktop users seeking hands-free accessibility, presentation control, or experimental multimodal interaction. Its modular Python/React architecture supports future extensions such as custom gesture macros.

---

## 31. Zenthmext

Zenthmext is a spatial UI universal media extraction and local vault management platform. It addresses fragmented media downloading workflows by pairing a spatial React interface (`interface/`) with a Python extraction engine (`core/`) for web users.

The frontend is developed using React with a high-contrast spatial UI, smooth scroll animations, and interactive media cards.

The application's core functionality includes media stream parsing, universal media extraction and downloading, and local vault organization for offline playback and management.

The backend architecture utilizes Python and FastAPI (`core/`) to handle media extraction requests and local vault file management.

The system incorporates local vault storage so downloaded media remains under user control without external cloud dependencies.

The platform is intended for users seeking a clean, spatial web workspace for media extraction and local organization. Its decoupled frontend/backend structure supports future extensions such as playlist batching.

---

## 32. Imapixorn

Imapixorn is a zero-dependency, client-side image manipulation studio built with HTML5, CSS3, and Vanilla JavaScript. It addresses privacy concerns and upload delays in online editors by executing all image processing locally in the browser for general users and creators.

The frontend is developed using Vanilla HTML5, CSS3, and ES6+ JavaScript, pairing a SaaS-style marketing landing page (`index.html`) with a split-pane Image Manipulation Studio (`app/home.html`).

The application's core functionality includes drag-and-drop upload, resolution control with aspect-ratio locking, quick-crop presets (`1:1`, `4:3`, `16:9`), geometric transformations, real-time Canvas filters, and format conversion (`PNG`, `JPEG`, `WEBP`) with target file-size compression.

The architecture is 100% client-side using the HTML5 `<canvas>` 2D context and `FileReader` APIs, requiring no build step, package manager, or backend server.

The system incorporates local-only browser execution so user images never leave the device.

The platform is intended for users needing fast, privacy-preserving image editing and compression directly in the browser. Its static multi-page structure supports future extensions such as batch image processing.

---

## 33. Jumpavix

Jumpavix is a cross-platform 2D arcade game built with HTML5 Canvas, Vanilla JavaScript, CSS3, and Capacitor `8.1.0` for web and Android. It addresses simple single-screen clones by adding progressive difficulty, slow-motion mechanics, and procedural audio for casual web and mobile gamers.

The frontend is developed using HTML5 Canvas (`#flappyCanvas`), CSS3, and Vanilla ES6+ JavaScript, packaged for Android (`com.oriongd.jumpavix`) via `@capacitor/android`.

The application's core functionality includes 60 FPS gravity/rotation/collision physics, five progressive difficulty levels (scaling pipe speed and narrowing gaps), a slow-motion toggle, procedural Web Audio API sound effects, and adaptive keyboard (`ArrowUp`, `Space`) + touch controls (`PAUSE`, `EXIT`, `Slow Mo`).

The architecture is a modular, class-based client-side engine (`VisualEffects`, `GameState`, `UIRenderer`, `GameController`) with no backend server or external database.

The platform is intended for desktop and mobile arcade players, delivering an immediately playable, zero-backend game. Its Capacitor wrapper supports future extensions such as native leaderboards.

---

## 34. Daterakiv

Daterakiv (Daterakiv Archive Vault) is a client-offline, multi-profile calendar, tasks, notes, and reminders archive vault built as a Progressive Web App (PWA). It addresses cloud-sync privacy concerns by storing all records locally in isolated browser profiles for productivity-focused individuals.

The frontend is developed using React `^19.0.1`, TypeScript `~5.8.2`, Vite `^6.2.3`, and Tailwind CSS `^4.1.14`, styled with an editorial "paper and ink" aesthetic and configurable per-profile accent colors.

The application's core functionality includes an interactive calendar for notes, tasks, and reminders, multiple isolated local user profiles (`ProfileContext`), and analytical productivity views (Dashboard, Trends, Focus mode, Archive, and Activity Logs).

The architecture is 100% client-side with zero backend dependencies, persisting per-profile data in browser `localStorage` and enabling offline installability via `public/manifest.json` and `public/sw.js`.

The system incorporates local-only storage and profile isolation so personal, work, and project timelines remain completely private.

The platform is intended for users seeking a fast, distraction-free, zero-telemetry personal planner. Its modular React context architecture supports future extensions such as encrypted JSON backup/export.

---

## 35. Xorionhud

Xorionhud is a lightweight, hardware-composited 32bpp Windows desktop identity widget built with C# and .NET 8.0 Windows Forms. It addresses static desktop backgrounds by presenting live developer focus areas, tech stacks, internship milestones, and quick-connect links in an industrial cyberpunk HUD.

The frontend is developed using C# and .NET 8.0 Windows Forms with hardware-composited 32bpp transparent layering, styled as an industrial cyberpunk HUD.

The application's core functionality includes displaying developer focus areas, technology stacks, internship milestones, and interactive quick-connect profile links without disrupting active desktop workflows.

The architecture is a standalone Windows desktop executable with no external database or backend server required, with documentation maintained in `PRD.md`, `DESIGN.md`, and `TECH_STACK.md`.

The platform is intended for desktop personalization and developer branding on Windows. Its lightweight WinForms architecture supports future extensions such as live GitHub/RSS telemetry feeds.

---

## 36. Nyxastrix

Nyxastrix is a native Android landscape tactical puzzle and investigation game built with Kotlin and Gradle. It addresses casual mobile puzzle fatigue by combining campaign progression with multi-discipline hacking and logic challenges in a liquid-glass cyberpunk presentation.

The frontend is developed natively for Android in Kotlin, featuring a landscape tactical interface styled with liquid-glass cyberpunk visuals.

The application's core functionality includes campaign progression, tactical investigation grids, signal and routing puzzles, memory challenges, cryptographic ciphers, and interactive terminal command sequences.

The architecture is a self-contained native Android application built with Kotlin and Gradle, managing campaign state and puzzle logic locally on-device.

The platform is intended for mobile strategy and puzzle gamers who enjoy cyber-investigation themes. Its modular Kotlin architecture supports future extensions such as additional campaign chapters.

---

## 37. Cableronx

Cableronx is a static product showcase web application for a patent-applied smart physical charging disconnect system. It addresses overnight smartphone overcharging, battery swelling, and thermal stress by presenting the proposed hardware regulator concept to prospective consumers, partners, and reviewers.

The frontend is developed using React 19, Vite 8, and CSS, featuring interactive sections, animations, a 3D device hero visual (`cableronx_hero_device_1778656769196.png`), and a live demo embed.

The application's core functionality includes problem/solution storytelling, technical specification breakdowns, FAQs, pre-order/early-access messaging, and a client-side contact form powered by Web3Forms.

The architecture is a static frontend showcase with no embedded firmware or backend server, communicating inquiries directly through Web3Forms.

The platform is intended for prospective early adopters, hardware partners, and stakeholders evaluating the Cableronx patent-applied concept.

---

## 38. Worldekov

Worldekov (Ecosphere) is a TypeScript-based sustainability decision-support prototype spanning household, campus, and regional workflows. It addresses fragmented environmental tracking by modeling resource-efficiency decisions across multi-role user interfaces.

The frontend is developed using TypeScript and Next.js-style web components, providing role-specific views for household, campus, and regional sustainability workflows.

The application's core functionality includes resource consumption modeling, environmental impact tracking, and sustainability decision-support workflows across multiple operational scales.

The architecture is a TypeScript web prototype designed to demonstrate multi-role environmental operations.

The platform is intended for sustainability planners, campus teams, and researchers evaluating ecological decision-support tools.

---

## 39. TheOrionGD

TheOrionGD is the main developer portfolio and system architecture showcase for Godfrey T R (`https://the-orion-gd.vercel.app/`). It addresses technical storytelling by presenting AI-native systems, XR innovations, edge biometrics, and spatial telemetry projects in a unified web platform.

The frontend is developed using TypeScript, React/Next.js, Tailwind CSS, and interactive system architecture diagrams, featuring live portfolio previews and dark-mode engineering aesthetics.

The application's core functionality includes project architecture showcases, skill/stack matrices, live system diagrams, and a real-time Brevo lead email notification system (`api/`).

The backend/API layer utilizes serverless API routes (`api/`) integrated with Brevo for lead notifications, deployed on Vercel.

The platform is intended for recruiters, engineering leaders, and collaborators exploring Godfrey T R's production systems and architecture work.

---

## 40. Algorivexara

Algorivexara is an interactive, browser-based coding playground and skill metrics platform developed during the Prodigy InfoTech Web Development Internship. It addresses the setup friction of coding practice by providing a zero-backend, single-page workspace for students and junior developers.

The frontend is developed using Vanilla HTML5, CSS3, and ES6+ JavaScript, featuring a dark glassmorphic UI with a synchronized line-numbered code editor and responsive sidebar/mobile navigation.

The application's core functionality includes JavaScript, Python, and C++ code templates, a simulated promise-based execution console, RPG-style XP/level progression, activity heatmaps, and a local leaderboard.

The architecture is 100% client-side with no backend server, persisting user profiles, submissions, and streaks in browser `localStorage`.

The platform is intended for students and junior developers practicing algorithms in a zero-setup browser environment.

---

## 41. Arcadynovexa

Arcadynovexa is a self-contained, local-multiplayer web arcade developed during the Prodigy InfoTech Web Development Internship. It expands a classic Tic-Tac-Toe assignment into six distinct game arenas for 2 to 8 local players on a single device.

The frontend is developed using Vanilla HTML5, CSS3, HTML5 Canvas, and ES6+ JavaScript, styled in a cyberpunk retro-synth theme across `index.html`, `setup.html`, and six game pages (`ttt.html`, `dots.html`, `dice.html`, `maze.html`, `reflex.html`, `time_attack.html`).

The application's core functionality includes six playable strategy, reflex, memory, and speed-typing arenas, programmatic Web Audio API sound synthesis (`AudioSynthesizer`), and HTML5 Canvas particle celebrations (`ParticleSystem`).

The architecture is 100% client-side with zero external dependencies, sharing player names, custom colors, and round state across pages via `sessionStorage`.

The platform is intended for local-multiplayer browser gaming without internet or backend requirements.

---

## 42. Meteoclimora

Meteoclimora is a full-stack meteorological insights and weather operations console developed during the Prodigy InfoTech Web Development Internship. It addresses fragmented weather monitoring by combining real-time forecasting views with an operational climate dashboard.

The frontend is developed using Tailwind CSS and responsive web views, presenting atmospheric metrics, forecasts, and historical trend visualizations.

The application's core functionality includes weather telemetry ingestion, real-time forecasting displays, and operational climate monitoring dashboards.

The backend architecture utilizes Express.js and MongoDB to handle weather API routing and persist meteorological records.

The platform is intended for users and operators monitoring real-time weather conditions and climate trends.

---

## 43. Narrativisora

Narrativisora is a static personal portfolio website developed during the Prodigy InfoTech Web Development Internship as a digital identity for Godfrey T R. It presents academic background, certifications, technical skills, and engineering projects in a "Red + Silver" dark-mode glassmorphic interface.

The frontend is developed using semantic HTML5, CSS3 custom properties (`backdrop-filter` glassmorphism), and Vanilla JavaScript (`index.html`, `styles.css`, `script.js`), using responsive Grid and Flexbox layouts.

The application's core functionality includes structured academic/certification showcases, interactive section navigation, and smooth UI transitions with zero framework dependencies.

The architecture is 100% static client-side, requiring no backend server or build step.

The platform is intended for recruiters, mentors, and peers reviewing Godfrey T R's credentials and projects.

---

## 44. Tickorhythra

Tickorhythra is a precision browser-based chronometer, stopwatch, and Pomodoro focus timer developed during the Prodigy InfoTech Web Development Internship. It addresses `setInterval` tab-drift in web timers by using monotonic `performance.now()` timing and `requestAnimationFrame` for distraction-free time tracking.

The frontend is developed using Vanilla HTML5, CSS3, and ES6+ JavaScript (`index.html`, `style.css`, `main.js`) in a dark glassmorphic UI with keyboard shortcuts (`Space`, `L`, `R`, `T`) and mobile bottom-sheet modals.

The application's core functionality includes a centisecond stopwatch with lap tracking, a countdown timer, a Pomodoro focus/break timer, local Web Audio API sound synthesis, and client-side CSV lap export.

The architecture is 100% client-side and offline-capable with no backend server.

The platform is intended for students and professionals needing sub-millisecond, privacy-first timing and focus sessions in the browser.

---

## 45. Skilbentx

Skilbentx is a static, animated UI/UX internship portfolio showcasing SkillCraft internship deliverables, Figma design sources, PDF presentations, and official credentials. It addresses scattered design artifacts by organizing case studies and task outcomes into a responsive bento-grid interface.

The frontend is developed using static HTML, CSS, and animated web components arranged in a responsive bento-grid layout (`assets/`, `documents/`, `task-outcome/`).

The application's core functionality includes interactive case-study browsing, direct access to Figma source links, embedded PDF presentations, and credential verification displays.

The architecture is 100% static client-side with no backend server.

The platform is intended for design recruiters and reviewers evaluating SkillCraft UI/UX internship work and deliverables.

---

## 46. Epyxmerkl

Epyxmerkl (`v1.0.0`) is a three-tier Precision Endpoint Security and Multi-Tenant SaaS governance platform designed to monitor Windows endpoints, compute dynamic trust scores, and enforce multi-tenant security policies. It addresses endpoint visibility and compliance gaps by combining a native Windows telemetry agent, a centralized API backend, and a 3D security console for enterprise security operators.

The frontend is developed using React 19 and Three.js (`epyxmerkl-app`), implementing interactive fleet health dashboards and 3D topology visualizations. The visual system incorporates a dark security-console aesthetic with responsive layouts across desktop and mobile viewports.

The application's core functionality includes real-time endpoint telemetry collection, dynamic device trust scoring, multi-tenant policy enforcement, and historical audit log inspection. These modules enable operators to monitor Windows endpoints and respond to posture anomalies across isolated tenant workspaces.

The backend architecture utilizes Express 5 (`epyxmerkl-backend`) paired with a C# .NET 8 Windows agent (`epyxmerkl-agent`) that streams signed heartbeats and process telemetry. Data is managed through MongoDB, supporting tenant-isolated audit logs and device state persistence.

The system incorporates signed agent heartbeats, tenant-isolated access control, and policy enforcement guardrails to protect endpoint telemetry and enforce multi-tenant boundaries.

The platform is intended for security operators and enterprise IT teams, providing unified endpoint governance and real-time trust visibility. Its modular three-tier architecture supports future extensions such as cross-platform agents and automated SIEM alerting.
