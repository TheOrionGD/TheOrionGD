# System Architecture

## Architecture overview

Xorionhud is a two-source-file native desktop application. It has no backend service, database, or remote API layer.

```mermaid
flowchart LR
    classDef silver fill:#414A4C,stroke:#C0C0C0,stroke-width:2px,color:#F8F6F0
    classDef gold fill:#414A4C,stroke:#C9A227,stroke-width:2px,color:#F8F6F0

    P["src/Program.cs"]:::gold --> F["XorionhudForm"]:::silver
    F --> G["GDI+ Painter"]:::silver
    F --> D["32bpp DIB Section"]:::silver
    D --> W["UpdateLayeredWindow"]:::gold
    F --> T["NotifyIcon / Tray"]:::silver
    F --> M["Mouse / DPI Events"]:::silver
    F --> U["Default Browser"]:::gold
```

## Design decisions

- **Native rendering:** GDI+ and Win32 interop provide transparent per-pixel alpha.
- **Static content:** Profile values are initialized in source rather than loaded remotely.
- **Custom hitboxes:** Mouse interactions use rectangle bounds instead of standard control layouts.
- **No persistence:** The widget has no database or configuration file.

## Frontend architecture

Windows Forms hosts the `XorionhudForm`. The form creates a custom reference canvas and paints every visual element into it.

## Backend and service modules

None. URL opening is delegated to the operating system.

## Request/processing lifecycle

1. Application entry initializes Windows Forms and per-monitor DPI mode.
2. Normal mode creates `XorionhudForm`; preview mode creates the form and renders a bitmap.
3. `InitElements` loads profile models.
4. Timer and mouse events update state.
5. GDI+ paints to the DIB.
6. `UpdateLayeredWindow` composites the frame or `RenderToBitmap` writes PNG.

## Data flow

All profile and UI data is in memory. There is no read/write persistence.

## Authentication and authorization

None. The application has no accounts or permissions.

## Deployment architecture

Manual Windows deployment: restore/build with the .NET 8 SDK and run `XorionhudWidget.exe`. No CI/CD or installer exists.

## Known limitations

- Monolithic form implementation.
- Windows-only dependencies.
- No structured logging or telemetry.
- No test boundaries.
- Source-level profile configuration.

## Related documents

- [README](README.md)
- [PRD](PRD.md)
- [Tech stack](TECH_STACK.md)
- [Database schema](DATABASE_SCHEMA.md)
- [User flow](USER_FLOW.md)

