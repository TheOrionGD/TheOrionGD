# Database Schema

## Database status

No database technology or schema is implemented or configured in this repository.

## Verified entities

The application uses in-memory C# classes rather than database entities:

| C# class | Fields verified in source |
|---|---|
| `FocusCard` | `Type`, `Title`, `Subtitle`, `AccentColor`, `Bounds`, `IsHovered` |
| `SkillPill` | `Type`, `Name`, `Bounds`, `IsHovered` |
| `ExperienceCard` | `Company`, `Role`, `Detail`, `Period`, `Bounds`, `IsHovered` |
| `ConnectButton` | `Type`, `Handle`, `Platform`, `Url`, `Tooltip`, `Bounds`, `IsHovered` |
| `BackgroundParticle` | `X`, `Y`, `VX`, `VY`, `Radius`, `Phase`, `Alpha`, `IsSilver` |

## Persistence

No tables, collections, primary keys, relationships, indexes, constraints, migrations, seeds, or database connections exist.

## Data lifecycle

- Profile values are constructed in `InitElements`.
- UI models live for the lifetime of `XorionhudForm`.
- Mouse and timer events mutate hover and animation state.
- No record is stored or retrieved outside process memory.

## Data integrity

Data integrity depends on C# object initialization and fixed source constants. It is not managed through a database engine.

## Related documents

- [Architecture](ARCHITECTURE.md)
- [Technology stack](TECH_STACK.md)
- [API documentation](API_DOCUMENTATION.md)

