# Contributing

## Prerequisites

- Windows 10 or 11.
- .NET 8 SDK.
- Git.

## Setup

```powershell
git clone https://github.com/TheOrionGD/Xorionhud.git
cd Xorionhud
dotnet restore XorionhudWidget.csproj
dotnet build XorionhudWidget.csproj
dotnet run --project XorionhudWidget.csproj
```

No environment variables or third-party packages are required by the current source.

## Repository workflow

1. Create a focused branch from the current default branch.
2. Make a small implementation or documentation change.
3. Run the build and preview smoke check where applicable.
4. Open a pull request with source evidence and screenshots for UI changes.

No repository-specific branch-naming convention is defined.

## Coding standards

- Keep changes consistent with C# 12 and the existing nullable settings.
- Preserve Win32 resource cleanup and disposal behavior.
- Use the existing palette and DPI scaling patterns.
- Do not add dependencies unless necessary and approved.
- Update [README.md](README.md) and relevant documents when behavior changes.

## Commit conventions

No formal commit convention is configured. Use concise, descriptive commit subjects.

## Issues and proposals

Open an issue at:

https://github.com/TheOrionGD/Xorionhud/issues

Include reproduction steps, Windows version, .NET SDK version, and expected versus actual behavior.

## Pull requests

- Describe the problem and implementation.
- Reference related issues.
- Include build and preview evidence.
- Do not include secrets or production credentials.
- Avoid unrelated documentation or formatting changes.

## Testing

No automated test project exists. Proposed tests should cover preview rendering and interaction logic when a test framework is added.

*** Add File: P:\Repo\Cloned_Repositories\Xorionhud\SECURITY.md
# Security Policy

## Supported versions

The repository exposes project version `1.0.0` in `XorionhudWidget.csproj` and no separate support matrix.

## Security overview

Xorionhud is a local Windows Forms process with no backend, database, authentication, secrets, or network API implementation.

## Implemented controls

- No credential storage.
- No environment variables.
- No third-party runtime dependencies declared.
- URL launch calls use fixed source-defined HTTPS URLs.
- Native resources are disposed during form cleanup.

## Authentication and authorization

No authentication or authorization is implemented because the application is local and stateless.

## Secret management

No secret-management mechanism is required or implemented. Do not add production credentials to source or documentation.

## Vulnerability reporting

Report suspected vulnerabilities privately or through a repository issue:

- https://github.com/TheOrionGD/Xorionhud/issues

Do not publish exploitable secrets or a working exploit that exposes real systems.

## Response process

There is no documented maintainer response-time commitment. Reporters should provide affected version, Windows/.NET environment, reproduction steps, and impact.

## Dependency considerations

No NuGet package dependencies are declared. Security depends on the installed .NET runtime and Windows platform updates.

## Known limitations

- Browser-launch exceptions are silently caught.
- No structured logging or security telemetry.
- No installer signing or update verification.
- No automated dependency scanning or security tests.

