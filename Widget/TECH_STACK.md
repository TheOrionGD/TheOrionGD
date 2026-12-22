# Technology Stack

## Verified technologies

| Layer | Technology | Version evidence | Purpose |
|---|---|---|---|
| Language | C# | C# 12 in project context | Application implementation |
| Runtime | .NET | 8.0 | Windows desktop execution |
| Target framework | `net8.0-windows` | Project file | Windows Forms desktop output |
| UI framework | Windows Forms | Project property `UseWindowsForms` | Native form and tray host |
| Graphics | GDI+ / System.Drawing | Source imports | Custom drawing |
| Native interop | Win32 and GDI APIs | Source declarations | Layered windows and DIB surfaces |
| Package manager | NuGet | No third-party packages declared | SDK package restore, but no package dependencies |
| Build system | Microsoft.NET.Sdk | Project file | Restore, build, and run |

## Frontend

There is no HTML, CSS, JavaScript, or web frontend. The interface is custom-painted by GDI+ in a Windows Forms form.

## Backend

No backend framework or service is implemented.

## Database

No database technology is configured. See [Database Schema](DATABASE_SCHEMA.md).

## Authentication

No authentication or authorization technology is configured.

## AI/ML

The UI text describes AI focus areas, but no AI/ML runtime or library is implemented in this repository.

## External integrations

| Integration | Status | Evidence |
|---|---|---|
| GitHub profile URL | Implemented | `https://github.com/TheOrionGD` |
| LinkedIn profile URL | Implemented | `https://www.linkedin.com/in/theoriongd/` |
| Portfolio URL | Implemented | `https://the-orion-gd.vercel.app/` |
| HackerRank profile URL | Implemented | `https://www.hackerrank.com/Xorionhud07` |
| YouTube channel URL | Implemented | `https://www.youtube.com/@theoriongd` |

Each integration opens with the OS default browser. Availability of remote websites is operationally unverified.

## Infrastructure and deployment

No CI/CD workflow, Docker configuration, installer, deployment script, or hosting configuration exists in the repository.

## Verification status

- Project configuration is verified from source.
- Build verification is unverified in this environment because the .NET CLI is unavailable.
- No test framework is configured.

*** Add File: P:\Repo\Cloned_Repositories\Xorionhud\TASK.md
# Development Task Tracking

## Status labels

- **Completed:** Source implementation exists.
- **In Progress:** No active implementation is identified.
- **Pending:** Not implemented or not verified.
- **Blocked:** Cannot proceed with available repository evidence/tools.

## Completed

| Task | Evidence | Verification |
|---|---|---|
| Create layered WinForms widget | `CreateParams.ExStyle`, `UpdateLayeredWindow` | Source verified |
| Add custom identity interface | `InitElements`, painting methods | Source verified |
| Add profile URL actions | `ConnectButton` and `OpenUrl` | Source verified |
| Add system tray menu | `NotifyIcon` and `ContextMenuStrip` | Source verified |
| Add DPI handling | `PerMonitorV2`, `OnDpiChanged` | Source verified |
| Add headless preview | `--preview` and `RenderToBitmap` | Source verified |
| Add preview asset | `assets/preview.png` | File verified |

## In progress

No task is currently identified as in progress.

## Pending

| Priority | Task | Dependency | Reason |
|---|---|---|---|
| High | Add automated tests | Test framework selection | No test project exists |
| High | Verify Windows build/run | Working .NET SDK | SDK unavailable in this environment |
| Medium | Improve browser-launch error handling | Diagnostics approach | Failures are currently silent |
| Medium | Externalize profile configuration | Configuration format decision | Static content is compiled in source |
| Low | Add keyboard and screen-reader support | UI architecture review | Custom hitboxes lack accessibility semantics |
| Low | Add CI/CD | Repository workflow decision | No workflow exists |

## Known defects and gaps

- Browser launch exceptions are caught without logging or user feedback.
- No automated test suite.
- No build or deployment automation.
- Profile content requires rebuilding after changes.
- No persisted window position.
- No keyboard navigation.

## Technical debt

- The large `XorionhudForm.cs` combines UI models, painting, state, tray behavior, and Win32 interop.
- Silent URL-launch exception handling lacks diagnostics.
- Fixed in-source profile content is not configuration-driven.

## Suggested next actions

1. Install the .NET 8 SDK and verify build/start/preview behavior.
2. Add focused tests for preview rendering and URL configuration.
3. Split rendering and profile models into smaller source modules.
4. Add visible, local-only error reporting for browser launch failures.

