# Start with a finding

**[Open the browser sample](https://este729z.github.io/genome-early-access/)** and follow a finding to its source. Compare the original measurement with the requirement. Open Atlas to see what else is connected. The sample uses prepared results and cannot inspect your files.

## Desktop preview guide

These instructions apply once a download is listed in [Desktop availability](README.md#desktop-availability). Use the installer that matches your processor. Keep an internet connection available for the first launch while GENOME retrieves its runtime and local AI.

> **Stop** if a file is reported as malware, damaged, altered or blocked by policy. Do not override those alerts. An unrecognized publisher is a different warning. Continue only for a verified official download on a device where installation is permitted.

### Check the download

Compare the file size and SHA-256 value with the exact release entry. If your file manager provides a checksum tool, select SHA-256. Alternatively, these optional checks read the downloaded file. Replace the path with the actual filename.

| System | Optional integrity check |
| --- | --- |
| macOS | `shasum -a 256 "/path/to/installer.dmg"` |
| Windows PowerShell | `Get-FileHash -Algorithm SHA256 -LiteralPath "C:\path\to\installer.exe"` |
| Ubuntu | `sha256sum "/path/to/installer.deb"` |

A match checks the file against the listed release. It cannot establish publisher identity. If anything differs, stop and download a fresh copy from the official release.

### macOS · Apple Silicon

**Open disk image → Applications → GENOME**

The preview uses an ad hoc signature and has not been notarized. If macOS reports only an unidentified developer, review **System Settings → Privacy & Security → Security** after the first attempt. Confirm the app name before choosing **Open Anyway** if offered and permitted. Never disable Gatekeeper.

### Windows · x64 and ARM64

**Settings → System → About → System type** shows the processor architecture. Open the matching installer. The runtime needs virtualization and WSL 2. Windows may ask for administrator approval or a restart to enable these features.

If SmartScreen reports only an unrecognized app, choose **More info** to inspect its identity. Choose **Run anyway** only for a verified preview when allowed. If the option is unavailable, stop. Do not disable security controls.

### Ubuntu 24.04 Desktop

**Files → Downloads → Open With → App Center or Software Install → Install**

Open the matching .deb package. Confirm the system installation prompt, then open GENOME from Applications. A managed computer may require help from its administrator.

## First launch and recovery

1. Explore the bundled sample before connecting a source. Local AI preparation may continue while you explore.
2. Choose a small folder you have permission to read. Grant access only to the intended location. Review the selected folder and analysis settings before starting.
3. Open a finding and compare it with the original passage. Check dates and scope before acting on an answer.

If preparation stops, check disk space, connectivity and permissions. Reopen the application and use its retry option if offered. For repeated integrity errors, stop and report the version and error text. Keep your workspace intact.

To remove the desktop app, use Applications on macOS, Installed apps on Windows or App Center on Ubuntu. Removing an app may leave local assessments and runtime data behind. Keep any saved workspace you still need. Do not manually remove database, virtual machine or source directories.

[Report an issue](https://github.com/este729z/genome-early-access/issues/new) with the platform, version and steps to reproduce. Omit secrets, private paths and personal data.
