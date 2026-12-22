# Product Requirements Document

> Source of truth: [src/Program.cs](src/Program.cs) and [src/XorionhudForm.cs](src/XorionhudForm.cs). Status labels are Implemented, Partially Implemented, Unverified, or Planned.

## Product overview

Xorionhud is a Windows-only native desktop identity widget for presenting TheOrionGD's focus areas, technology skills, internship history, certifications, featured projects, and external profile links.

## Problem statement

The product consolidates a personal profile into a persistent native desktop surface instead of requiring a browser or web wrapper.

## Objectives

1. Render a transparent, animated identity dashboard.
2. Display fixed developer profile information.
3. Open external profile destinations.
4. Integrate a system tray and provide a headless PNG preview.

## Target users

- Developers seeking a desktop identity summary.
- Recruiters or collaborators seeking quick profile access.
- Local users who want a lightweight personal dashboard.

## Functional requirements

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| FR-1 | Launch a borderless Windows layered window | Implemented | `CreateParams.ExStyle` and `UpdateLayeredWindow` |
| FR-2 | Display focus areas, skills, internships, and profile buttons | Implemented | `InitElements` |
| FR-3 | Animate particles and avatar/ring effects | Implemented | 33 ms timer and painting routines |
| FR-4 | Drag, minimize, close, and restore the widget | Implemented | Mouse and tray handlers |
| FR-5 | Open external URLs | Implemented | `Process.Start` |
| FR-6 | Render PNG previews from CLI arguments | Implemented | `--preview` branch |
| FR-7 | Persist user configuration or profile edits | Planned | No persistence layer |
| FR-8 | Authenticate or authorize users | Planned | Not applicable to a local profile widget |

## Non-functional requirements

- Windows 10/11-compatible native execution.
- .NET 8 Windows Forms and GDI+.
- Per-monitor V2 DPI scaling.
- No third-party packages.
- No database or remote API dependency.
- Resource cleanup for timers, fonts, tray components, and DIB handles.

## Scope and limitations

The application presents compiled static content. There is no data model, content editor, backend, database, authentication, network synchronization, installer, or automated test suite.

## Success criteria

- [Unverified] Release build succeeds with the .NET 8 SDK.
- [Implemented] Source initializes and paints the widget.
- [Implemented] Source supports tray show/hide and URL launch actions.
- [Implemented] Source supports `--preview`.
- [Unverified] These behaviors have not been executed in this environment because `dotnet` is unavailable.

## Related documents

- [Design](DESIGN.md)
- [Technology stack](TECH_STACK.md)
- [Architecture](ARCHITECTURE.md)
- [User flows](USER_FLOW.md)
- [Acceptance criteria](ACCEPTANCE_CRITERIA.md)

