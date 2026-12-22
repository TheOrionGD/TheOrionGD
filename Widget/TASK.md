# Development Task Tracking

## Status labels

- **Completed:** Source implementation exists.
- **In Progress:** No active implementation is identified.
- **Pending:** Not implemented or not verified.
- **Blocked:** Cannot proceed with available repository evidence or tools.

## Completed tasks

| Task | Evidence | Verification |
|---|---|---|
| Create layered WinForms widget | `CreateParams.ExStyle`, `UpdateLayeredWindow` | Source verified |
| Add custom identity interface | `InitElements` and painting methods | Source verified |
| Add profile URL actions | `ConnectButton` and `OpenUrl` | Source verified |
| Add system tray menu | `NotifyIcon` and `ContextMenuStrip` | Source verified |
| Add DPI handling | `PerMonitorV2`, `OnDpiChanged` | Source verified |
| Add headless preview | `--preview` and `RenderToBitmap` | Source verified |
| Add preview asset | `assets/preview.png` | File verified |
| Add comprehensive documentation | Repository documentation set | Present |

## In-progress tasks

No active implementation task is identified.

## Pending tasks

| Priority | Task | Dependency | Reason |
|---|---|---|---|
| High | Verify Windows build and run | .NET 8 SDK | SDK unavailable during this review |
| High | Add automated tests | Test framework selection | No test project exists |
| Medium | Improve browser-launch error handling | Diagnostics approach | Exceptions are currently silent |
| Medium | Externalize profile configuration | Configuration format decision | Profile content is compiled into source |
| Medium | Add CI/CD build verification | Workflow decision | No workflow exists |
| Low | Add keyboard and accessibility support | UI architecture review | Custom hitboxes lack accessibility semantics |

## Blocked tasks

| Task | Blocker |
|---|---|
| Runtime build verification | The current environment could not locate `dotnet` |

## Known bugs and defects

- Browser launch failures are caught without user feedback or logging.
- Preview rendering output is not documented as formally tested.
- DPI behavior may vary on monitors because runtime verification is unavailable.

## Technical debt

- `XorionhudForm.cs` combines UI models, painting, state, tray behavior, and Win32 interop.
- Profile content and URLs are fixed in source.
- There is no test boundary or dependency injection.
- The form has no structured exception or telemetry service.

## Dependencies between tasks

```mermaid
flowchart LR
    classDef gold fill:#414A4C,stroke:#C9A227,stroke-width:2px,color:#F8F6F0
    classDef silver fill:#414A4C,stroke:#C0C0C0,stroke-width:2px,color:#F8F6F0

    A["Install .NET 8 SDK"]:::gold --> B["Verify Build"]:::silver
    B --> C["Run Preview Smoke Check"]:::silver
    C --> D["Add Automated Tests"]:::gold
    E["Choose Configuration Format"]:::silver --> F["Externalize Profile Content"]:::silver
    G["Refactor Form Modules"]:::silver --> D
```

## Suggested next actions

1. Install the .NET 8 SDK and verify build, run, and preview behavior.
2. Add tests for preview rendering and static profile URL configuration.
3. Split UI models and Win32 rendering into smaller modules.
4. Add visible local error reporting for browser launch failures.
5. Add a minimal CI workflow that runs restore/build only after a test runner is established.

## Related documents

- [PRD](PRD.md)
- [Acceptance criteria](ACCEPTANCE_CRITERIA.md)
- [Architecture](ARCHITECTURE.md)
- [Contributing](CONTRIBUTING.md)
