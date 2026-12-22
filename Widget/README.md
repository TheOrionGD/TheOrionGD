<table align="center" width="100%">
  <tr>
    <td align="center" style="border: 2px solid #C9A227; padding: 28px; background-color: #414A4C;">
      <h1 align="center"><strong>Xorionhud</strong></h1>
      <p align="center">
        <em>A hardware-composited Windows desktop identity widget built with C# and .NET 8.</em>
      </p>
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/preview.png" alt="Xorionhud — Project Preview" width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-C9A227?style=flat-square" alt="License"></a>
  <img src="https://img.shields.io/badge/Status-Active-C0C0C0?style=flat-square" alt="Status">
  <img src="https://img.shields.io/badge/Built%20With-C%23-D4AF77?style=flat-square" alt="Technology">
</p>

<p align="center">
  <strong>A high-fidelity desktop identity dashboard for presenting TheOrionGD's professional focus, skills, experience, and profile links.</strong>
</p>

---

## Documentation

| Document | Purpose |
|---|---|
| [PRD.md](PRD.md) | Product requirements and scope |
| [DESIGN.md](DESIGN.md) | UI/UX visual and interaction design |
| [TECH_STACK.md](TECH_STACK.md) | Verified technologies |
| [TASK.md](TASK.md) | Work status and remaining tasks |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Internal structure |
| [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) | Verified persistence status |
| [API_DOCUMENTATION.md](API_DOCUMENTATION.md) | CLI and external URL behavior |
| [USER_FLOW.md](USER_FLOW.md) | Local user journeys |
| [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md) | Testable feature outcomes |
| [CHANGELOG.md](CHANGELOG.md) | Git-verified change history |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution workflow |
| [SECURITY.md](SECURITY.md) | Security policy |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community standards |
| [LICENSE](LICENSE) | MIT license |

## 1. Project Title and Tagline

### Xorionhud

Xorionhud is a native Windows desktop widget that presents a developer identity in a compact, interactive cyberpunk HUD interface. It combines low-level Win32 layered-window rendering, GDI+ drawing, DPI-aware layout, animation, hitbox routing, and system-tray integration into a single .NET 8 Windows Forms application.

The repository addresses the need for a personalized desktop presence that can remain visually lightweight and always accessible without relying on a web wrapper or a separate background service.

**Tagline:** Identity, expertise, and profile access at a glance.

| Project information | Details |
|---|---|
| Project name | Xorionhud |
| Project category | Native Windows desktop widget |
| Primary domain | Developer identity and professional profile presentation |
| Development status | Active, with no external services or persistence required |
| Primary language | C# |
| Main framework | .NET 8.0 Windows Forms |
| Repository | [https://github.com/TheOrionGD/Xorionhud](https://github.com/TheOrionGD/Xorionhud) |
| License | MIT |

### Project identity

Xorionhud is distinguished by direct hardware-composited desktop rendering rather than a conventional WinForms control layout or web-based shell. It uses a 32-bit per-pixel alpha surface, custom GDI+ graphics, and Win32 interop to produce a transparent, animated, industrial-style interface.

The primary objective is to provide a visually polished personal dashboard for 1080p, 1440p, and 4K Windows displays. It is intended for personal use by developers or creators who want a portable summary of their experience and online profiles.

This repository is a desktop application and developer showcase. It is not a web application, mobile application, backend service, or data-driven API.

### Project objectives

1. Present developer focus areas, technologies, internships, and external profiles.
2. Render a transparent Windows desktop widget with per-pixel alpha compositing.
3. Provide a smooth animated interface with hover feedback and DPI-aware scaling.
4. Support desktop tray controls and headless PNG preview rendering.

---

## 2. Visual Showcase

### Primary application preview

![Primary application preview](assets/preview.png)

*Figure 1: Xorionhud's rendered identity dashboard, including focus areas, skills, internship experience, and profile links.*

### Additional visual references

| Preview | Description |
|---|---|
| ![Xorionhud preview](assets/preview.png) | The repository's verified application preview rendered as a PNG. |

### Architecture preview

```mermaid
flowchart LR
    A["Program.cs"] --> B["XorionhudForm"]
    B --> C["GDI+ Widget Painter"]
    B --> D["32bpp DIB Section"]
    D --> E["UpdateLayeredWindow"]
    B --> F["System Tray"]
    B --> G["Mouse and DPI Events"]
    B --> H["External Browser Links"]
```

*Figure 2: The actual application lifecycle and rendering path.*

### Visual asset information

- Main interface: A 530 x 800 reference canvas with an industrial charcoal and crimson visual system.
- Navigation: Interactive profile buttons, focus cards, experience cards, close/minimize controls, and tray menu actions.
- Primary workflow: Launch, view the identity dashboard, interact with cards, open profile links, or hide the widget in the system tray.
- Responsive behavior: Per-monitor V2 DPI scaling recalculates dimensions, fonts, layout, and drawing scales.
- Design characteristics: Transparent layered window, particle constellation, glow effects, hover states, and animated avatar energy rings.

---

## 3. About the Project

### Project overview

Xorionhud is a Windows-only desktop identity widget developed in C# 12 and targeting .NET 8.0. The application starts as a transparent layered window, initializes a DPI-aware reference layout, creates an off-screen 32-bit ARGB device-independent bitmap, and sends that surface to the desktop through `UpdateLayeredWindow`.

The widget presents TheOrionGD's core focus areas, technology skills, internship experience, and profile destinations. User interactions are implemented through custom hitboxes rather than standard WinForms controls.

### Problem statement

A conventional profile page requires a browser, while ordinary desktop widgets often depend on browser-rendered UI, platform wrappers, or heavyweight application frameworks. Xorionhud demonstrates a native alternative that is compact, visually expressive, and independent of web or database services.

### Proposed solution

The repository implements a native WinForms host with custom painting and direct Win32 interop. It processes mouse hover and click events, updates animation state at a 33 ms interval, redraws an off-screen bitmap, and blits it into a layered desktop window. A system tray icon provides show/hide, profile, about, and exit actions.

### Target audience

| Audience | Requirement | Relevant functionality |
|---|---|---|
| Developers | A portable visual profile | Focus areas, skills, and experience |
| Recruiters | Quick access to professional links | GitHub, LinkedIn, portfolio, HackerRank, and YouTube |
| Personal users | A lightweight desktop dashboard | Tray controls and draggable window |
| .NET learners | An example of native graphics interop | GDI+, DPI scaling, Win32, and layered windows |

### Project scope

**Included in the current implementation**

- Native 32bpp transparent layered-window rendering.
- Per-monitor V2 DPI scaling and DPI change handling.
- Animated particles, glow pulses, orbit rings, hover states, and breathing effects.
- Profile, focus, skill, experience, and tray interactions.
- Headless PNG rendering through `--preview <output.png>`.

**Partially implemented**

- Browser-launch error handling is silent and logs no diagnostic output.
- Headless rendering uses a form instance but is not covered by automated tests.

**Outside the current implementation**

- Authentication, authorization, database persistence, and backend APIs.
- CI/CD workflows, automated test suites, deployment packaging, and installer scripts.

### Current implementation status

The core widget is implemented and includes GUI rendering, interaction, tray behavior, and preview generation. The repository does not contain automated tests or build automation. Browser launching and preview rendering are implemented but were not verified in this environment because the .NET SDK was unavailable.

---

## 4. Why This Project Matters

### Practical problem

Desktop profile information is often scattered across browser tabs and web profiles. A native widget can consolidate a personal summary into a persistent, visually distinct surface that is independent of an account system or remote application.

### Existing challenges

1. **Transparent desktop rendering:** Standard controls do not by themselves provide the required per-pixel alpha rendering.
2. **High-DPI consistency:** Fixed layouts can appear blurry or misaligned across monitor scaling settings.
3. **Low visual disruption:** Motion and transparency must remain smooth while avoiding excessive system usage.

### Project approach

Xorionhud draws to an off-screen 32bpp DIB and composites it with `UpdateLayeredWindow`. Layout and fonts use a 96-DPI reference scale and are recalculated through `OnDpiChanged`. A 30 FPS timer drives only UI motion, while static and animated content is painted in a custom GDI+ pipeline.

### Expected benefits

| Area | Expected benefit | Implementation evidence |
|---|---|---|
| Native experience | No browser wrapper or web runtime is required | WinForms host and Win32 interop |
| Visual clarity | Crisp rendering across supported DPI settings | Per-monitor V2 DPI handling |
| Personal workflow | Quick access to professional profiles | Direct URL launch hitboxes |
| Desktop integration | Tray-based visibility and menu controls | `NotifyIcon` and `ContextMenuStrip` |

### Limitations and practical considerations

Xorionhud is Windows-only and requires Windows Forms and Win32 APIs. It has no persistent data layer, network synchronization, or centralized configuration. Its profile content is compiled into `XorionhudForm.cs`, so changing the identity or links requires rebuilding the application.

---

## 5. Key Features

### Feature 01 — Layered desktop rendering

**Purpose:** Render a transparent, per-pixel-alpha widget directly on the Windows desktop.

**Description:** The form uses a 32bpp off-screen DIB section and Win32 `UpdateLayeredWindow` for hardware-composited presentation.

**How it works:**

1. The application creates compatible memory and device contexts.
2. GDI+ paints the widget into a 32-bit ARGB bitmap.
3. Win32 composites the bitmap as a layered window.

**Technical implementation:** `XorionhudForm.cs`, GDI+, `CreateDIBSection`, `UpdateLayeredWindow`, and Win32 interop.

**User benefit:** Smooth transparent presentation with a custom borderless visual surface.

**Implementation status:** Implemented and verified from source.

### Feature 02 — Animated particle constellation

**Purpose:** Add ambient motion and visual depth.

**Description:** A deterministic particle collection drifts behind the widget and produces proximity-based red and silver connection lines.

**How it works:**

1. `InitParticles` creates and positions particles.
2. A 33 ms timer advances particle motion and pulse state.
3. The painter redraws particles and their nearby connection lines.

**Technical implementation:** `BackgroundParticle`, `Random(1337)`, `System.Windows.Forms.Timer`, and GDI+ painting.

**User benefit:** Adds motion and a distinctive cybernetic visual identity.

**Implementation status:** Implemented and verified from source.

### Feature 03 — Per-monitor DPI scaling

**Purpose:** Preserve layout and typography across monitor DPI settings.

**Description:** The application enables per-monitor V2 DPI awareness and recalculates layouts when DPI changes.

**How it works:**

1. `SetHighDpiMode(HighDpiMode.PerMonitorV2)` is applied during startup.
2. `OnDpiChanged` updates the scale and fonts.
3. Dimensions, hitboxes, and drawing operations use scaled values.

**Technical implementation:** `.NET` DPI APIs, `OnDpiChanged`, and a base 530 x 800 layout.

**User benefit:** Consistent visual sizing and sharper text across supported displays.

**Implementation status:** Implemented and verified from source.

### Feature 04 — Interactive profile routing

**Purpose:** Provide direct access to professional destinations.

**Description:** Custom rectangles track hover and click actions for focus cards, internships, profile buttons, and utility cards.

**How it works:**

1. Hitboxes are updated during the paint cycle.
2. Mouse move and click events test those rectangles.
3. `Process.Start` opens the selected URL with `UseShellExecute`.

**Technical implementation:** WinForms mouse events, custom rectangles, and `System.Diagnostics.Process`.

**User benefit:** External profiles can be opened directly from the widget.

**Implementation status:** Implemented and verified from source.

### Feature 05 — System tray companion

**Purpose:** Keep the widget accessible while not occupying the desktop.

**Description:** A tray icon offers show/hide, profile links, About information, and exit actions.

**How it works:**

1. `NotifyIcon` is initialized with a generated OGD brand icon.
2. A context menu exposes application actions.
3. Double-clicking or selecting Show / Hide restores or minimizes the dashboard.

**Technical implementation:** `NotifyIcon`, `ContextMenuStrip`, and `ToolStripMenuItem` actions.

**User benefit:** The widget can remain out of the way and be reopened quickly.

**Implementation status:** Implemented and verified from source.

### Feature 06 — Headless preview renderer

**Purpose:** Render a PNG snapshot without opening the interactive window.

**Description:** Passing `--preview <output.png>` creates the form, renders its bitmap surface, and writes the PNG to disk.

**How it works:**

1. `Program.Main` receives the command-line arguments.
2. It initializes the form and calls `RenderToBitmap`.
3. The bitmap is saved in PNG format and the process exits.

**Technical implementation:** C# command-line parsing, `System.Drawing.Bitmap`, and `ImageFormat.Png`.

**User benefit:** The interface can be captured for previews or documentation.

**Implementation status:** Implemented and verified from source.

### Feature inventory

| Feature | Module | Status | Verification evidence |
|---|---|---|---|
| 32bpp layered rendering | `XorionhudForm.cs` | Implemented | Win32 interop and `RenderLayeredWindow` |
| Particle animation | `XorionhudForm.cs` | Implemented | Timer and particle painting |
| DPI scaling | `XorionhudForm.cs` | Implemented | Per-monitor V2 configuration and `OnDpiChanged` |
| Interactive hitboxes | `XorionhudForm.cs` | Implemented | Mouse move and click handlers |
| System tray controls | `XorionhudForm.cs` | Implemented | `NotifyIcon` and context menu |
| Headless preview | `Program.cs` | Implemented | `--preview` branch |

### Supporting capabilities

- Draggable window movement using mouse capture.
- Hover tooltips for selected cards and controls.
- Close and minimize controls.
- Animated avatar rings and breathing glow effects.
- Custom rendering of the OGD tray icon.
- Resource cleanup for timers, fonts, DIB surfaces, tray components, and forms.

---

## 6. How It Works

### System execution overview

The application initializes Windows Forms DPI behavior, checks for the preview argument, and either renders a PNG or creates `XorionhudForm`. The form initializes fonts and UI elements, recreates the DIB surface, starts a timer, builds the tray menu, and paints the widget.

### Primary execution lifecycle

```mermaid
flowchart TD
    A["ApplicationEntry Point"] --> B["Initialize Windows Forms"]
    B --> C["Enable Per-Monitor V2 DPI"]
    C --> D{"Preview Argument?"}
    D -->|Yes| E["Render Bitmap"]
    E --> F["Save PNG and Exit"]
    D -->|No| G["Initialize XorionhudForm"]
    G --> H["Create DIB and DPI-Aware Fonts"]
    H --> I["Initialize Cards, Profiles, and Tray"]
    I --> J["Start 33 ms Animation Timer"]
    J --> K["Paint and Composite Frame"]
    K --> L["Process Hover, Drag, and Click Events"]
    L --> K
```

*Figure 3: Actual startup and rendering lifecycle.*

### Request processing

1. **Input:** Mouse movement, click, drag, DPI, tray, and command-line input.
2. **Validation:** Hitboxes and mouse buttons are checked before actions.
3. **Processing:** UI state, animation state, and hitboxes are updated.
4. **Persistence:** None; identity data is compiled into the form.
5. **Response:** The form is repainted or an external browser is opened.
6. **Error handling:** Browser launch failures are caught; no log or user notification is emitted.

### Component interaction

`Program` constructs `XorionhudForm`. The form initializes UI models, paints them, owns the tray icon and timer, and invokes Windows APIs. External interactions are limited to opening URLs in the default browser.

### Data lifecycle

No database or network persistence exists. Focus areas, skills, internships, profile URLs, and visual settings are loaded into in-memory collections during form initialization. The preview output is written directly to a PNG file.

### Failure handling

Invalid or unavailable browser launch targets are caught without crashing the application. The repository does not implement structured logging, crash reporting, health checks, or retry logic.

---

## 7. Technology Stack

### Technology overview

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Language | C# | C# 12 | Application logic and rendering |
| Runtime | .NET | 8.0 | Desktop application runtime |
| UI framework | Windows Forms | net8.0-windows | Native form host and tray integration |
| Graphics | GDI+ | System.Drawing | Custom widget painting |
| Desktop interop | Win32 and GDI APIs | Windows | Layered windows and off-screen DIB rendering |
| Database | Not used | - | No persistent application data |
| Authentication | Not used | - | No accounts or access control |
| API | Not used | - | No HTTP backend |
| Testing | Not present | - | No test project detected |
| Deployment | Manual | - | No CI/CD or installer scripts detected |

### Programming languages

C# is used for application entry, UI state, GDI+ rendering, Win32 interop, animation, tray behavior, and PNG preview output.

### Frontend technologies

The frontend is a custom-painted Windows Forms application rather than WPF, XAML, or a web UI. GDI+ provides text, shapes, gradients, icons, and alpha output.

### Backend technologies

No backend framework is present. The application contains no server, middleware, REST routes, or external service client beyond browser launch.

### Database and storage

No database or file-based application storage is implemented. The only generated application artifact in normal source usage is a local PNG when using preview mode.

### External integrations

| Integration | Purpose | Connection method | Status |
|---|---|---|---|
| GitHub | Open profile | Default browser | Implemented |
| LinkedIn | Open profile | Default browser | Implemented |
| Portfolio | Open portfolio | Default browser | Implemented |
| HackerRank | Open profile | Default browser | Implemented |
| YouTube | Open channel | Default browser | Implemented |

### Development and build tools

The project is built with the .NET SDK and the Microsoft.NET.Sdk project format. No third-party NuGet dependencies are declared. Visual Studio or VS Code can run and debug the project on Windows.

---

## 8. Application Preview

### Interface overview

The interface is a fixed reference canvas adapted to DPI. It contains a header, profile identity block, six focus cards, ten skill chips, three internship cards, five external-profile buttons, utility controls, footer information, and animated background particles.

### Identity dashboard

![Interface preview](assets/preview.png)

**Purpose:** Present the developer profile and provide quick access to external destinations.

**Main elements:**
- Identity header and OGD monogram.
- Focus-area, skill, and internship sections.
- Profile buttons and system utility controls.

**User interaction:** Drag to move, hover to highlight, click cards or profile buttons to open URLs, minimize to the tray, or close the application.

### System tray menu

**Purpose:** Control widget visibility and launch profile destinations without reopening the main window.

**Main elements:**
- Show / Hide Dashboard.
- Portfolio, GitHub, LinkedIn, HackerRank, and YouTube actions.
- About dialog and Exit actions.

**User interaction:** Right-click the tray icon for the context menu or double-click it to toggle visibility.

### Responsive behavior

The interface is not web-responsive. It uses desktop window sizing and per-monitor DPI scaling while retaining a single native 530 x 800 card layout.

### Non-visual project preview

The headless CLI preview command generates a transparent 32bpp PNG:

```powershell
dotnet run -- --preview preview.png
```

---

## 9. Getting Started

### Prerequisites

Ensure the following are installed:

| Requirement | Minimum version | Purpose |
|---|---|---|
| Windows | Windows 10 or Windows 11 | Required by Windows Forms and Win32 APIs |
| .NET SDK | 8.0 | Build and run the project |

### Clone the repository

```bash
git clone https://github.com/TheOrionGD/Xorionhud.git
cd Xorionhud
```

### Install dependencies

The project declares no third-party packages. Restore the SDK-provided dependencies with:

```bash
dotnet restore XorionhudWidget.csproj
```

### Environment configuration

No environment variables or `.env` file are required.

### Database setup

No database setup is required.

### Start the development environment

```powershell
dotnet run --project XorionhudWidget.csproj
```

### Build the application

```powershell
dotnet build XorionhudWidget.csproj -c Release
```

### Run tests

No test project or verified test command exists in the repository.

### Verify installation

After a successful run, the identity widget should appear on the desktop and an OGD tray icon should be visible. For a headless snapshot:

```powershell
dotnet run --project XorionhudWidget.csproj -- --preview preview.png
```

### Troubleshooting

| Problem | Possible cause | Resolution |
|---|---|---|
| Project cannot build | .NET 8 SDK is missing | Install the .NET 8 SDK |
| Application does not appear | Running outside Windows | Run on Windows 10 or Windows 11 |
| Browser link does not open | Default browser launch failed | Verify the default browser configuration |
| Preview command writes nothing | Output path is invalid | Use a writable absolute or relative PNG path |
| Text appears too small or large | Monitor scaling changed | Restart the application or verify DPI settings |

---

## 10. How to Use

### Initial access

Build or run the project. The application opens as a borderless layered widget and adds an OGD icon to the Windows notification area.

### Authentication workflow

No authentication workflow is implemented. There are no accounts, credentials, sessions, or role restrictions.

### Main application workflow

1. Launch the widget.
2. Review the profile identity and professional sections.
3. Hover over cards and controls for visual feedback.
4. Drag the card to reposition it.
5. Click a profile or utility card.
6. Minimize to the tray or exit from the tray menu.

### Profile links

**Purpose:** Open verified external profile destinations.

**Instructions:**

1. Locate one of the profile buttons.
2. Hover to display the platform-specific tooltip.
3. Click the button.
4. The default browser receives the configured URL.
5. The browser launch result is not reported inside the widget.

**Expected output:** A new browser navigation or application launch.

**Error handling:** Exceptions are caught silently.

### Tray operations

**Purpose:** Hide or restore the widget and access profile actions.

**Instructions:**

1. Right-click the OGD tray icon.
2. Select Show / Hide Dashboard to toggle visibility.
3. Select a profile action to open it in the browser.
4. Select Exit to close the application.

**Expected output:** The widget becomes visible or hidden and profile actions open URLs.

**Error handling:** Browser launch failures are silent.

### Role-based operations

| Role | Available actions | Restrictions |
|---|---|---|
| Local user | View, move, hide, restore, open profiles | No application-level permissions |

### Common usage scenarios

**Scenario 1 — Desktop profile**

Launch the application and keep the widget visible while presenting or browsing developer profiles.

**Scenario 2 — Headless preview**

Run the preview command to create `preview.png` without opening the interactive window.

### Ending a session

Use the close button or select Exit from the tray menu. Closing the form disposes the timer, tray icon, fonts, context menu, tooltip, and native DIB resources.

---

## 11. Project Highlights

### Engineering highlights

- **Native alpha compositing:** Uses a 32-bit DIB and `UpdateLayeredWindow`.
- **DPI awareness:** Recalculates layout and fonts for per-monitor V2 scaling.
- **Custom rendering:** Paints the complete interface without external UI controls or CSS.
- **Headless preview:** Reuses the painting pipeline for PNG generation.

### Important implementation decisions

| Decision | Reason | Technical impact |
|---|---|---|
| WinForms with Win32 interop | Native transparent desktop rendering | Direct GDI+ and DIB management |
| 530 x 800 reference canvas | Stable design geometry | DPI scaling and custom layout logic |
| Timer interval of 33 ms | Approximately 30 FPS | Predictable animation cadence |
| No database | The project presents static profile data | Simple deployment and no persistence |

### Distinctive capabilities

The project demonstrates the combination of a WinForms host, custom hitbox interaction, layered-window alpha blending, and GDI+ painting in a compact native desktop application.

### Engineering challenges

The implementation requires manual resource lifecycle management, Win32 structure definitions, scaling calculations, transparent painting, and animated state handling. It also needs to separate normal window behavior from rendered transparency and tray lifecycle behavior.

### Implementation status summary

| Area | Status | Notes |
|---|---|---|
| Desktop UI | Implemented | Custom GDI+ interface |
| Animation | Implemented | Timer-driven particles and effects |
| External links | Implemented | Default-browser launch |
| Preview CLI | Implemented | PNG output |
| Tests | Not present | No test project detected |
| CI/CD | Not present | No workflows detected |

---

## 12. Technical Overview

### Project structure

```text
Xorionhud/
├── assets/
│   └── preview.png
├── src/
│   ├── Program.cs
│   └── XorionhudForm.cs
├── .gitignore
├── LICENSE
├── README.md
└── XorionhudWidget.csproj
```

### Module responsibilities

| Module | Responsibility | Main implementation |
|---|---|---|
| `src/Program.cs` | Startup, DPI initialization, preview CLI | `Main` entry point |
| `src/XorionhudForm.cs` | Widget UI, painting, interactivity, tray, interop | `XorionhudForm` |
| `XorionhudWidget.csproj` | SDK project configuration | Output, target framework, startup object |
| `assets/preview.png` | Repository visual preview | Static PNG asset |

### Internal architecture

The application has a small two-source-file architecture. `Program` configures the process and delegates to `XorionhudForm`. The form owns the UI state, resources, rendering, interaction, tray integration, and browser launch behavior.

### Data flow

Static profile collections are initialized in memory. Mouse and timer events update UI state. `PaintWidget` reads that state and draws to an off-screen bitmap. The bitmap is either written to a file or sent to the desktop through Win32.

### API interaction

The project does not expose or consume an application API. External browser navigation is its only external integration.

### Database interaction

No database or persistence library is included.

### State and processing

UI state is represented by in-memory card collections, hover flags, animation values, drag state, timer state, tray state, and native device-context handles.

### Configuration management

Configuration is compiled directly into the project file and source code. No environment configuration or runtime configuration system is present.

### Important implementation constraints

The application is limited to Windows. It uses unmanaged resources and native interop, so disposal is important. Profile content is not externally configurable. Browser launch failures are not surfaced.

---

## 13. Security and Reliability

### Authentication

No authentication mechanism is implemented.

### Authorization

No roles or permissions are implemented.

### Input validation

Command-line preview handling requires at least two arguments and a `--preview` first argument. Mouse input is checked through hitboxes and button comparisons.

### Secret management

No secrets or environment variables are required.

### Data protection

The application processes no personal data, credentials, or remote records. It only stores fixed profile display strings and URLs in source code.

### Error handling

Browser launch exceptions are caught locally. Native resource cleanup is implemented during form disposal. The repository does not include structured logging or crash reporting.

### Dependency security

The project declares no third-party NuGet packages. Security therefore depends primarily on the .NET runtime and the Windows platform.

### Reliability considerations

Timer-driven rendering is stopped during form disposal and tray hiding. Native DIB resources and GDI+ fonts are explicitly disposed. There is no retry, monitoring, health-check, or background-service infrastructure.

### Known limitations

- Browser launch errors are silent.
- No automated tests protect rendering or interaction behavior.
- No release packaging or update mechanism is configured.
- Profile content and URLs require source changes and a rebuild.

---

## 14. Testing and Deployment

### Testing strategy

No automated test project is present. Validation is currently based on source inspection and manual execution on Windows.

### Test inventory

| Test area | Framework or method | Coverage | Verification status |
|---|---|---|---|
| Unit tests | None detected | Not applicable | Not present |
| UI tests | None detected | Not applicable | Not present |
| Preview rendering | Manual CLI execution | PNG generation | Implemented but not verified in this environment |
| Build | .NET SDK | Project compilation | Could not be verified because `dotnet` was unavailable |

### Execute tests

No repository-standard test command is available.

### Build verification

```powershell
dotnet build XorionhudWidget.csproj -c Release
```

### CI/CD

No GitHub Actions workflows or other CI/CD configuration were detected.

### Deployment architecture

The application is intended for manual local deployment on Windows. It has no installer, container, hosting service, or update channel in the repository.

### Deployment procedure

1. Install the .NET 8 Windows runtime prerequisites.
2. Build the project in Release configuration.
3. Copy the resulting application artifacts to the target Windows machine.
4. Launch `XorionhudWidget.exe`.

### Operational verification

Successful operation is indicated by the layered widget and tray icon. The preview mode can be verified by confirming that the requested PNG file is written.

### Deployment limitations

The repository does not provide signing, installer generation, versioned release packaging, or automatic deployment verification.

---

## 15. Future Improvements

### Planned technical improvements

1. **Automated tests:** Add rendering, hitbox, preview, and lifecycle tests.
2. **Structured configuration:** Move profile content and URLs to a typed configuration file.
3. **Visible error reporting:** Surface browser-launch and rendering failures.

### Architecture improvements

Separate painting, models, tray behavior, and Win32 interop into smaller modules to improve maintainability and testability.

### Feature improvements

Add configurable themes, localization, keyboard navigation, and a settings surface. Add configurable startup position and persistence for window location.

### Testing improvements

Create unit tests for utility logic and integration tests for preview rendering. Include a release build check and smoke test in CI.

### Security improvements

Add URL allowlisting and structured exception handling. Add signed release builds and dependency/runtime update practices.

---

## 16. Skills Demonstrated

### Technical skills

| Skill | Application in this project | Evidence |
|---|---|---|
| C# and .NET | Desktop application implementation | `src/Program.cs` |
| GDI+ | Custom graphics and animation | `src/XorionhudForm.cs` |
| Win32 interop | DIB creation and layered-window compositing | `UpdateLayeredWindow` declarations |
| Windows Forms | Timer, tray, dialogs, and DPI events | Form and tray implementation |
| Per-monitor DPI | Responsive native layout scaling | `OnDpiChanged` |
| Native resource management | Cleanup of fonts and device contexts | `Dispose` and `CleanupDib` |

### Engineering skills

- Custom UI rendering.
- Animation and hitbox design.
- Windows platform integration.
- Native interoperation and unmanaged-resource management.
- Command-line utility implementation.
- Cross-section release documentation and preview workflows.

### Problem-solving

The repository demonstrates solving transparent-window rendering, custom layout, hover routing, tray integration, and DPI adaptation without relying on an external UI framework.

### Practical development experience

The project demonstrates native application construction, Win32 API integration, desktop UX, manual build configuration, visual asset generation, and direct external URL handling.

---

## 17. Author Profile

### Project author

**TheOrionGD**

The repository metadata and source identify TheOrionGD as the author and owner of this personal identity widget.

### Profiles

- GitHub: [https://github.com/TheOrionGD](https://github.com/TheOrionGD)
- LinkedIn: [https://www.linkedin.com/in/theoriongd/](https://www.linkedin.com/in/theoriongd/)

### Project contribution

The author implemented the desktop identity presentation, native rendering pipeline, tray behavior, profile routing, animations, and preview output represented by this repository.

### Repository contributors

No additional contributor list is verified in the repository.

---

## 18. License and Acknowledgements

### License

This project is distributed under the **MIT License**.

See the [LICENSE](LICENSE) file for complete licensing terms.

### Third-party acknowledgements

| Resource | Purpose | Attribution or license |
|---|---|---|
| .NET 8 | Application runtime | Microsoft .NET |
| Windows Forms | Desktop application framework | Microsoft .NET |
| GDI+ | 2D drawing and text rendering | Microsoft Windows |

### Assets and references

The repository's verified visual asset is [assets/preview.png](assets/preview.png). External profiles and websites are configured directly in `src/XorionhudForm.cs`.

### Final note

Xorionhud is a native, Windows-only identity widget with a complete custom rendering pipeline and lightweight profile interactions. It is not a web service or data-driven application, and it does not currently include automated tests or CI/CD configuration.

---

<p align="center">
  <sub>Powered by C#, .NET 8, Windows Forms, GDI+, and Win32 · Developed and maintained by <a href="https://github.com/TheOrionGD">TheOrionGD</a></sub>
</p>

<p align="center">
  <sub>Part of TheOrionGD Product Line · Xorionhud</sub>
</p>
