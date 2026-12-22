# Security Policy

## Supported versions

The project identifies version `1.0.0` in [XorionhudWidget.csproj](XorionhudWidget.csproj). No separate supported-version matrix is defined.

## Security architecture overview

Xorionhud is a local Windows Forms application with:

- No backend.
- No database.
- No authentication system.
- No environment variables.
- No HTTP API.
- No third-party NuGet dependencies declared.

## Implemented security controls

- Profile destinations are fixed string constants in source.
- Browser launch uses `ProcessStartInfo` with `UseShellExecute = true`.
- No secret or credential storage mechanism exists.
- Native resources and timers are disposed in `Dispose`.

## Authentication and authorization

No authentication or authorization is implemented because the application is local and stateless.

## Secret management

No secret management is implemented or required. Do not add real credentials, tokens, private keys, or production secrets to source or `.env.example`.

## Vulnerability reporting

Report suspected vulnerabilities through GitHub Issues:

https://github.com/TheOrionGD/Xorionhud/issues

Include:

- Affected source file or behavior.
- Windows and .NET SDK versions.
- Reproduction steps.
- Expected and observed behavior.
- Impact assessment.

Do not publish production secrets or an exploit against a live system.

## Responsible disclosure

Allow maintainers reasonable time to review and address a report before public disclosure.

## Security response process

No published maintainer SLA exists. A response should follow repository review, source correction, verification on Windows, and a documented release or commit.

## Dependency and configuration considerations

- The project declares no third-party NuGet dependencies.
- Security updates depend on the Windows platform and installed .NET runtime.
- No signed installer or update channel is present.
- No CI dependency scanning is configured.

## Known security limitations

- Browser-launch exceptions are silently caught.
- External destinations are not validated by a centralized allowlist.
- No structured security logging or crash reporting.
- No automated security tests.
- No installation signing or deployment verification.

## Related documents

- [Technology stack](TECH_STACK.md)
- [Architecture](ARCHITECTURE.md)
- [Contributing](CONTRIBUTING.md)
