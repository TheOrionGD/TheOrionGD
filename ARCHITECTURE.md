# System Architecture — TheOrionGD

```mermaid
flowchart LR
    classDef ui fill:#F8F6F0,stroke:#C0C0C0,stroke-width:2px,color:#414A4C
    classDef core fill:#414A4C,stroke:#D4AF77,stroke-width:2px,color:#F8F6F0

    Client["React + Vite (App.tsx, components/, data/)"]:::ui --> API["api/ & server.js (vercel.json)"]:::core
    API --> Brevo["Brevo Lead Email Notifications"]:::core
```
