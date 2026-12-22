# API Documentation

## API status

Xorionhud does not implement an HTTP API, REST endpoints, GraphQL schema, RPC service, or webhook receiver.

## Command-line interface

The only application interface is command-line preview mode.

```powershell
dotnet run --project XorionhudWidget.csproj -- --preview preview.png
```

| Argument | Required | Type | Purpose |
|---|---|---|---|
| `--preview` | Yes for preview mode | String literal | Enables headless rendering |
| Output path | Yes for preview mode | String | PNG output location |

The normal startup command is:

```powershell
dotnet run --project XorionhudWidget.csproj
```

## External integrations

The application launches external URLs using `Process.Start` and `UseShellExecute = true`.

| Destination | Method | URL |
|---|---|---|
| GitHub | OS default browser | `https://github.com/TheOrionGD` |
| LinkedIn | OS default browser | `https://www.linkedin.com/in/theoriongd/` |
| Portfolio | OS default browser | `https://the-orion-gd.vercel.app/` |
| HackerRank | OS default browser | `https://www.hackerrank.com/Xorionhud07` |
| YouTube | OS default browser | `https://www.youtube.com/@theoriongd` |

## Authentication and authorization

None for the application. Browser authorization is handled externally and is not implemented in this repository.

## Error behavior

The `OpenUrl` method catches exceptions without logging or presenting a status. Preview output exceptions are not intercepted.

## Not implemented

- HTTP endpoints
- API versioning
- Request/response schemas
- Status codes
- Authentication headers
- Rate limits
- Webhooks

