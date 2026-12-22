# UI/UX Design Documentation

> Visual implementation: [src/XorionhudForm.cs](src/XorionhudForm.cs)

## Design philosophy

The interface uses an industrial cyberpunk identity aesthetic with a compact 530 x 800 reference card and a charcoal, silver, and gold accent identity.

## Approved visual palette

| Role | Color |
|---|---|
| Environment black | `#08090B` |
| Main background | `#0D0F11` |
| Charcoal surface | `#111315` / `#181A1D` |
| Elevated surface | `#1E2125` / `#24272B` |
| Energy/signal | `#E53935` / `#FF3B30` |
| Crimson border | `#8B1E23` / `#6F2428` |
| Primary text | `#F2F2F2` |
| Secondary text | `#A7AAAE` |
| Chip text | `#D5D7DA` |
| Gold identity accent | `#C9A227` |
| Silver identity accent | `#C0C0C0` |

The implementation currently uses the red/charcoal colors above; the gold/silver values are approved documentation identity colors and are not separate runtime theme constants.

## Typography

The implementation uses Segoe UI variants configured in `InitFonts`. Fonts scale from a 96-DPI reference and range from approximately 7.4 to 23.5 pixels according to the pixel-unit font definitions.

## Layout and sizing

- Reference card width: 530 px.
- Reference card height: 800 px.
- Reference padding: 22 px.
- Card corner radius: 22 px.
- Focus area: 3-column x 2-row grid.
- Skills: 10 pills across 2 rows.
- Experience: 3 cards.
- Profile links: 5 buttons.
- The primary window is positioned near the primary screen's upper-right working area.

## Components

Reusable source structures include `FocusCard`, `SkillPill`, `ExperienceCard`, `ConnectButton`, `BackgroundParticle`, and `AboutDialog`.

## Interaction patterns

- Click and drag the card surface to move it.
- Hover changes borders, surfaces, glows, and tooltips.
- Click close or minimize controls.
- Click profile and supporting cards to open destinations.
- Double-click or right-click the tray icon for tray actions.

## Animation

A `33 ms` timer provides approximately 30 FPS animation. It updates particles, breathing pulse, glow pulse, and orbit ring state.

## Accessibility

The application relies on custom painting and hitboxes. It does not implement keyboard navigation, screen-reader labels, configurable contrast, or reduced-motion settings.

## Existing visual reference

![Xorionhud preview](assets/preview.png)

## Known limitations

- Fixed desktop card layout, not responsive web layout.
- No keyboard navigation.
- No accessibility semantics or localized text.
- No theme or visual settings editor.

## Related documents

- [PRD](PRD.md)
- [Architecture](ARCHITECTURE.md)
- [Acceptance criteria](ACCEPTANCE_CRITERIA.md)

