# Acceptance Criteria

## AC-1 — Application startup

**Preconditions:** Windows, .NET 8 SDK/runtime, and project source.

**Expected behavior:** Normal startup creates a borderless, top-most widget without a taskbar button.

**Verification:** Implemented in source; unverified at runtime because the .NET CLI is unavailable.

**Negative scenarios:** Running outside Windows may fail due to Windows Forms and Win32 dependencies.

## AC-2 — DPI scaling

**Preconditions:** Windows per-monitor DPI settings.

**Expected behavior:** Fonts and layout scale through `PerMonitorV2` and `OnDpiChanged`.

**Verification:** Implemented in source; unverified at runtime.

## AC-3 — Profile rendering

**Preconditions:** Application startup.

**Expected behavior:** The UI shows six focus areas, ten skills, three experiences, five profile links, certifications, and projects.

**Verification:** Implemented in source; unverified at runtime.

**Edge case:** Content is compiled and cannot be changed without rebuilding.

## AC-4 — Hover and drag

**Preconditions:** Mouse input.

**Expected behavior:** Hover updates hitbox states and tooltips; holding the left mouse button moves the form.

**Verification:** Implemented in source; unverified at runtime.

## AC-5 — External profiles

**Preconditions:** Default browser and network access.

**Expected behavior:** Clicking a profile button starts the matching verified URL.

**Verification:** Implemented in source; remote availability unverified.

**Negative scenario:** Browser launch failure produces no visible application error.

## AC-6 — Tray behavior

**Preconditions:** Windows notification area.

**Expected behavior:** Tray icon exposes show/hide, profile links, About, and Exit actions.

**Verification:** Implemented in source; unverified at runtime.

## AC-7 — Headless preview

**Preconditions:** Writable output path and valid arguments.

**Expected behavior:** `--preview <path>` writes a PNG and exits.

**Verification:** Implemented in source; unverified at runtime.

**Negative scenario:** Missing arguments start the interactive application branch.

## AC-8 — Automated tests

**Expected behavior:** No repository test suite exists.

**Verification:** Pending.

