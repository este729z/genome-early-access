# Choose how to start

[Use my own data](https://este729z.github.io/genome-early-access/#mine) opens an empty workspace. Choose files, drop a folder or use the folder picker where available. Select a file type or **Extra copies** to narrow the list. Clear filters and search for a phrase, then select a match to read the highlighted text. **Clear workspace** forgets your selection without editing the originals.

**Change the dashboard.** In the sample, compare storage over time as stacked areas, individual lines or a snapshot heatmap. Select a series to filter by department, then select a source to inspect it. Hover over a series or focus its label to highlight the matching group in both sample charts. In either workspace, switch composition between donut, pie, bars and heatmap. Use **Expand** for a wider panel and **Restore** to return. The buttons below a chart select the same groups as its segments. Search coverage and largest files have independent view controls. Largest-file shares use only the displayed leaders. Personal charts use the current selection and do not invent historical data.

**Explore connections.** In Atlas or a personal relationship map, select a neighbor to follow its links. Use **Back** to retrace your steps. Switch to **Connection matrix** to see direct links from rows to columns. Choose a count to open the supporting records. Larger matrices show up to 16 items near the focus. The full reference list remains available. File mentions alone do not prove operational dependencies.

**Explore a group.** In **Storage explorer**, choose **Data size** to see which groups occupy the most space or **File count** to see which contain the most files. Select a colored cell where a row meets a size range. Open a file by its path, or choose **Filter dashboard** to recalculate the charts for that subset. The filter appears when a group narrows the current view. **Ask about this group** opens a blank question for the selected files. When available, choose a finding such as **File-to-file links** or **Files with possible deadlines** to see the passages. **Back to dashboard** restores the chart and file page. Use the trail above the charts to go back. **Browse files** opens Explorer.

**Trace a connection.** In Ask, enter `What connects "Plan.txt" and "Budget.csv"?` using two actual filenames. If names repeat, quote their paths. A chain shows who mentions whom. Open each source and check the wording before treating a mention as a dependency. Only the checked text in the question’s scope can support an answer.

The browser compares file bytes. If two selections have the same name and contents but their locations are ambiguous, skip the repeat or confirm that they are separate copies. Files with identical bytes in distinct selected folders remain visible. Byte totals describe selections. They do not measure recoverable disk space.

**Search coverage** appears with your results. Text, Markdown, CSV, TSV, JSON and JSON Lines can be fully searched when all their text fits. Word, PDF, Excel and PowerPoint are partial previews. Scans, embedded objects, charts and other non-text content can be missed. PDF previews cover up to 40 pages. Each preview accepts up to 8 MiB and returns at most 131,072 characters. Unsupported files are searchable by name. Unreadable files and exclusions are counted separately. A search miss does not rule out a match elsewhere.

**Worth exploring** opens the files and passages behind a finding. Storage and exact contents are measured. Shared names, dates, references, version clues and possible sensitive information are suggestions to review, not AI decisions. The browser samples up to 32,000 preview characters per distinct file and four million in total for these suggestions.

Select up to **1,500 files per browser workspace**. Comparing two folders supports **500 files total** across the pair. GENOME does not upload their contents. Reloading or leaving the page clears the selection. Use the workspace switcher to keep it while exploring the demo. **Continue this investigation on desktop** can save a local text reminder with your search and filters. Keep it private. Select the original source again in the desktop application.

## Find a use for AI

In Explorer, select files and choose **Explore AI uses**. Review the suggested business outcome and open a matching passage. The suggestions use local patterns in available text and links. They can miss relevant material. Confirm permissions, authority and sensitive content with the owner before using a document.

Choose **Screen for this use** where offered. Inspect held files and select individual candidates only after review. Screening gives no permission to train or deploy a model. In **Compare pilot results**, enter manual and assisted totals for the same tasks, including human review time. The comparison stays in the current view and resets when the view is rebuilt.

[AI adoption in the guided demo](https://este729z.github.io/genome-early-access/#ai) shows example proposals and their source records. The fictional support cohort permits internal retrieval evaluation only.

## Connect a source

For connected storage, [download GENOME](README.md#desktop-availability), open **Connections** in the installed application and choose the source type. Use only authorized, read-only access. Start with a small scope, test access, run an assessment and inspect a finding against its evidence.

- **Files and folders** — select the specific folder you want to explore. A synced folder represents its local contents.
- **Network storage** — select Dell PowerScale / OneFS, SMB or NFS as appropriate. Confirm the server, share or export and the permitted folder.
- **SFTP** — choose SFTP folder. Verify the SSH host key with the server owner before entering read-only credentials. For SSHFS or an existing mount, choose Already mounted folder only if GENOME can access the path.
- **Object storage** — choose S3 bucket for Amazon S3, MinIO or ObjectScale, Azure Blob Storage for containers, or Google Cloud Storage bucket with a read-only HMAC key. Limit the scope to an appropriate bucket, container or prefix.
- **Cloud drives** — select Google Drive, OneDrive or SharePoint. Provider setup and administrator consent may be needed. Confirm the intended account and folder.
- **Databases and APIs** — use a read-only PostgreSQL view or an authorized HTTPS records endpoint. For offline tabular work, select CSV or JSON files directly in the browser.
- **Collector metadata ZIP** — import an authorized listing without a live connection. Only the metadata in that export is available. To search document contents, select the original files or connect to their source.

Never enter infrastructure credentials on the public demo page. Provider configuration and available access vary by environment.

# Start with a finding

**[Open the interactive tour](https://este729z.github.io/genome-early-access/#demo)**. Select a department, then compare **Since July** and **Since August**. Under **Which sources could fill up?**, choose a time horizon. The scenario extends the average monthly change from the selected baseline to September, with usage floored at zero. Each source has its own limit. A source exactly at its limit counts as full and contributes zero excess. Space on one system cannot offset another system’s shortfall in this calculation. Open any row to inspect its source.

Choose **Investigate this estimate in Ask**. The answer keeps the same department, baseline and time horizon. Open **Calculation** for the monthly rate or select a source to check its original measurements. **Who owns them?** and **What could be affected?** focus on sources that could reach their limits. Changing the number of months recalculates the full original selection, including systems that still had space in the previous scenario. The estimate assumes unchanged allocations. A documented connection alone cannot establish an outage.

Choose **All 10 investigations**, select a business question, then open a supporting record. In **Atlas**, choose a relationship to see its evidence. In **Ask**, try “Compare NFS and SMB” and then “Who owns them?”

Northstar Systems is a fictional company. Sentinel is an optional fictional engineering project. All sources and figures are simulated. Browser answers use prepared records and local calculations. No account, model download or connection to your files is needed.

## Desktop preview guide

[Ubuntu 24.04 Desktop downloads](README.md#desktop-availability) are available now. Other platforms remain in preparation. Use the installer that matches your processor. Keep an internet connection available for the first launch while GENOME retrieves its runtime and local AI.

> **Stop** if a file is reported as malware, damaged, altered or blocked by policy. Do not override those alerts. An unrecognized publisher is a different warning. Continue only for a verified official download on a device where installation is permitted.

### Ubuntu 24.04 Desktop

Use **Settings → System → About** to check the processor. Choose [x64 for Intel or AMD](https://github.com/este729z/genome-early-access/releases/download/early-access-ubuntu-x64-1/GENOME-Ubuntu-x64.deb) or [ARM64 for Arm](https://github.com/este729z/genome-early-access/releases/download/early-access-ubuntu-arm64-1/GENOME-Ubuntu-ARM64.deb).

1. In Downloads, open the .deb with **App Center** or **Software Install**.
2. Choose **Install**. Review Ubuntu’s prompt. A managed computer may require administrator approval.
3. Open **GENOME** from Applications. Leave your connection active for the first launch. GENOME downloads and verifies about 4.9 GB of runtime and model files automatically. You do not need to assemble the .bin files.

These Early Access packages are unsigned. If you want to verify the installer separately, compare its SHA-256 with the [x64 release](https://github.com/este729z/genome-early-access/releases/tag/early-access-ubuntu-x64-1) or [ARM64 release](https://github.com/este729z/genome-early-access/releases/tag/early-access-ubuntu-arm64-1). A matching checksum confirms file integrity, not publisher identity. The releases also include the evaluation license, third-party notices and corresponding sources.

### macOS and Windows

Installers are in preparation. Use the [browser tour](https://este729z.github.io/genome-early-access/) in the meantime. Follow your organization’s security policies.

## First launch and recovery

1. Explore the bundled sample before connecting a source. Local AI preparation may continue while you explore.
2. Choose a small folder you have permission to read. Grant access only to the intended location. Review the selected folder and analysis settings before starting.
3. Open a finding and compare it with the original passage. Check dates and scope before acting on an answer.

If preparation stops, check disk space, connectivity and permissions. Reopen the application and use its retry option if offered. For repeated integrity errors, stop and report the version and error text. Keep your workspace intact.

To remove the desktop app, use Applications on macOS, Installed apps on Windows or App Center on Ubuntu. Removing an app may leave local assessments and runtime data behind. Keep any saved workspace you still need. Do not manually remove database, virtual machine or source directories.

[Report an issue](https://github.com/este729z/genome-early-access/issues/new) with the platform, version and steps to reproduce. Omit secrets, private paths and personal data.
