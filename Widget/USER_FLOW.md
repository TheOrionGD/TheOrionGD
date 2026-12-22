# User Flow

## Roles

| Role | Permissions |
|---|---|
| Local user | View, drag, minimize, restore, close, open profiles, and render preview |

## Main flow

```mermaid
flowchart TD
    classDef gold fill:#414A4C,stroke:#C9A227,stroke-width:2px,color:#F8F6F0
    classDef silver fill:#414A4C,stroke:#C0C0C0,stroke-width:2px,color:#F8F6F0

    A["Start Application"]:::gold --> B["Initialize DPI and Form"]:::silver
    B --> C["Display Identity Widget"]:::silver
    C --> D{"User Action"}:::gold
    D -->|Hover| E["Update Hover State"]:::silver
    D -->|Drag| F["Move Window"]:::silver
    D -->|Click Profile| G["Open Default Browser"]:::gold
    D -->|Minimize| H["Stop Animation and Hide"]:::silver
    D -->|Close| I["Dispose Resources"]:::silver
    H --> J{"Double-click Tray"}:::gold
    J -->|Yes| C
```

## Normal startup

1. `Program.Main` initializes Windows Forms.
2. Per-monitor V2 DPI mode is enabled.
3. `XorionhudForm` initializes fonts, cards, particles, tray, timer, and DIB state.
4. The widget appears in the upper-right primary working area.

## Interaction flow

1. Move the pointer over a card or control.
2. The hitbox updates hover state and tooltip.
3. Click a close or minimize control, or an identity card.
4. The corresponding close, hide, or browser action executes.

## Profile flow

```mermaid
sequenceDiagram
    actor User
    participant Widget
    participant OS
    User->>Widget: Click profile button
    Widget->>Widget: Match ConnectButton hitbox
    Widget->>OS: Process.Start URL
    OS-->>User: Open default browser
```

## Tray flow

1. Right-click the OGD tray icon.
2. Select Show / Hide, a profile destination, About, or Exit.
3. Show/Hide restores or stops animation and hides the form.
4. Exit closes the form and disposes resources.

## Preview flow

1. Pass `--preview` followed by an output path.
2. Create `XorionhudForm`.
3. Render its content to a PNG bitmap.
4. Save the file and exit without opening the interactive window.

## Error paths

- If browser launch fails, the exception is caught silently.
- If an output path is invalid, preview saving is not separately handled.
- Invalid preview arguments cause normal interactive startup only if fewer than two arguments are present or the first argument is not `--preview`.

## Related documents

- [PRD](PRD.md)
- [Acceptance criteria](ACCEPTANCE_CRITERIA.md)
- [Architecture](ARCHITECTURE.md)

