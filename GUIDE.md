# Choose how to start

**Browser edition** · Free for personal use and internal evaluation. Business production use requires a separate agreement. [License](GENOME-LICENSE.md) · [Privacy and notices](NOTICE.md)

[Explore solutions](https://este729z.github.io/genome-early-access/#solutions) · [Open my workspace](https://este729z.github.io/genome-early-access/#mine) · [Get the desktop app](#desktop-preview-guide)

On [Start](https://este729z.github.io/genome-early-access/#start), **Storage by department** uses only demo data. Choose a snapshot and a department. The total covers all departments. The change in TB compares the selected department with the preceding snapshot, when available. Select the name under **Largest source** to open its history. Use the DNA mark to return to Start.

**On a phone** use the menu beside the DNA mark to change sections. Tap **…** to switch workspaces, connect data, open Solutions or change the theme. Search stays in the top bar when available.

[Solutions](https://este729z.github.io/genome-early-access/#solutions) starts with **My files**. Ask questions across documents, investigate a decision, review duplicates, compare storage, trace dependencies, check a migration, evaluate AI opportunities or prepare a report. Choose **Examples** for separate walkthroughs using fictional data. **Business dependencies** shows which jobs use the order file.

After selecting files in Explorer, open **Solutions** in your workspace and choose **Ask about selected files** to limit a new question to those files. The regular Ask link keeps your current Ask scope. Investigations, AI Studio and Reports use the Explorer selection. Analytics and duplicate review use workspace data. The Atlas follows your Explorer view.

**Ready to try your data?** Choose a task in **Solutions**. Start Ask, Atlas or Analytics with **Choose files** or **Choose folder** where supported. When the files load, that task opens. For AI Studio, Investigations and Reports, use all loaded files or **Select in Explorer** to choose a smaller set. An existing selection stays in place. Reloading the tab clears your files.

**Need a live connection or local AI?** Install the [desktop preview](#desktop-preview-guide). The first time you open it, GENOME downloads everything it needs, including the local AI models. The browser searches and calculates locally. In supported browsers you can enable optional question interpretation using a model already on your device. Direct account sign-in and managed model connections require a configured GENOME installation.


**Explore storage changes in the demo.** Open [Design archive](https://este729z.github.io/genome-early-access/#source-0), choose two dates and switch between Usage and Change. Select a bar for its recorded value. Compare the source change with the folder changes and check any unattributed amount. Open a folder to trace its contribution and dependencies. Returning to the source keeps the selected interval. In a Design archive folder, select a filename for its recorded sizes or **File inventory** for the entire listing. Smaller files are grouped. The application link shows the configured reader of a file, which does not confirm that the job ran. Use the breadcrumb to return to the dashboard and its filters. Without folder snapshots, growth cannot be attributed to folders. In **Evidence by date**, check the location when names repeat. Month-only records can overlap the interval without an exact day. Undated records stay separate. A date alone cannot establish the cause of growth.

**Compare two sources.** Under **Compare growth**, choose a second simulated source. The dates above control both rows. Compare the change in TB with the percentage increase, then select a measurement to inspect its dated inventory record. Try comparing Design archive with People exports from July to September.

**Do two systems agree?** Select two complete CSV or TSV exports in Explorer and choose **Explore AI uses → Compare records across systems**. Map the ID and value columns in each file, even when their headers differ. Choose **Compare records** and open either value to inspect its original row. Matches use exact text, including spaces and leading zeros. Blank or repeated IDs stay unresolved. Counts are ID groups, with blanks grouped together. Use comparable units and dates. This read-only check covers eligible tables with up to 500 data rows and 80 columns each.

**Which route took longer?** In Explorer, select a complete CSV or TSV event log and choose **Explore AI uses**. In **Ask GENOME**, try “How long from "Intake" to "Ship"?” using the exact consecutive step names in your log. Ask checks up to six eligible logs separately, with a combined input limit of 1.2 million characters. Open the row links to inspect the cases behind the median. In **AI Opportunities**, open **Observed routes**. Choose **Ask about time** and try “Which cases took longer than 4 hours?” or “Where is the longest wait?” Select a result, choose a case and open a step to see the original row. Times span recorded events, including waiting. The comparison uses one median per case for each adjacent step pair. Choose **Where did work slow down?** to compare elapsed times between shared steps across earlier and later cases. **Check step order** separates missing steps from steps recorded too late. Pick a matching case and open the original event. **Estimate repeat costs** uses your own assumptions to estimate annual labor value and first-year net value across the selected log. A repeated step may be necessary. Elapsed time includes waiting and cannot establish labor costs.

**Trace a case across systems.** Select two or more complete CSV or TSV event logs together in Explorer and choose **Explore AI uses**. Each needs a case identifier (such as `Case ID` or `Request ID`), a step (`Step`, `Activity`, `Event` or `Stage`) and timestamps such as `2025-05-01T09:00:00Z` or `2025-05-01T11:00:00+02:00` in `Timestamp` or `Event Time`. Those examples represent the same instant. GENOME compares times in UTC and excludes tied cases. Include seconds and a known offset or `Z`. Up to three fractional digits are supported. Choose 2–12 eligible logs totaling up to 3,000 events. Confirm that the identifiers mean the same thing across logs and choose **Trace across logs**. Exact text matters, including leading zeros and spaces. Cases in just one log and repeated histories are also excluded. Select a transition and a case to inspect each original row. Timing describes the observed sequence. Missing events or unsynchronized clocks can distort the result.

To inspect individual routes, find **Observed routes**, select a route and a case, then open any step to see the source row. Use **Case ID**, **Stage** and **Timestamp** with one event per row, up to 3,000 events per eligible log. Use dates (`YYYY-MM-DD`) throughout or timestamps with a time zone (`Z` or an explicit offset) throughout. Each log is analyzed separately. Cases with one event, tied times or identical step and time histories are skipped. Elapsed time includes waiting and measures only the recorded span.

**Check when information became available.** For historical classification screening, supply both `InputAvailableAt` and `LabelAvailableAt`. GENOME separates training cases from later examples and excludes training labels that arrived after the cutoff. Without these times, a file-order comparison cannot establish historical accuracy. Exclude any information recorded after the original decision from your input text.

**Remove routing history from ticket subjects.** Use the original intake text. Replay checks for common assignment changes and routing notes that could reveal the answer. The check cannot detect every form of disclosure. Verify that the text was available before the routing decision.

**Check recent performance before investing.** AI Replay holds back pilot recommendations if fewer than half of later tickets received a suggestion or fewer than 60% of those suggestions matched the verified route. If the full history suggests a gain but the later workload breaks even or loses money at the same annual volume and costs, Replay withholds pilot advice. Replay also checks whether a simple rule with staff fallback matched or beat AI on the later tickets without introducing more mistakes. If it did, enter the rule’s costs. When the rule offers at least as much estimated first-year net value on that recent mix, Replay recommends another comparison on fresh tickets before choosing AI. Both estimates use the same monthly volume and charge review time only on suggestions. Review the time spent per ticket and any new routing mistakes. Passing these checks alone does not establish future performance.

**Would the routing policy hold up?** In **AI Pilot Lab**, compare the original staff decisions, a simple rule, all AI suggestions and restricted AI on the same later tickets. Restricted AI suggests a destination only when earlier predictions for it corrected more mistakes than they introduced. Only outcomes verified before the later period qualify. Open the earlier and later tickets to inspect decisions. Enter costs to compare estimated first-year value using the later workload mix. This historical check cannot establish future savings.

**Which queues should staff handle?** In **AI Pilot Lab**, select predicted destinations together. Compare correct routes and extra staff cases using the original staff decisions. Choose **Inspect affected tickets**, search by ticket ID, subject or queue, then switch between intake and verified outcome. Choose **Estimate this plan** and enter your costs to compare year-one net value, annual savings, payback and new errors with the original replay. Reassigning a queue removes its automation savings and its new error costs. Setup and running costs stay fixed. The original recommendation and live routing stay unchanged. Validate the plan on fresh tickets.

**Compare storage growth.** In the demo, choose a second source under **Compare growth**. Change dates or open the second source by name to keep both sources and the same period in view.

**How dependable is the routing result?** AI Replay compares staff and classifier accuracy on the same answered tickets. **Measured difference** requires at least 30 test tickets, 20 suggestions and a two-sided paired test below the 5% cutoff. Either method can lead. Otherwise the comparison is **Inconclusive**. These results alone cannot justify a pilot. Enter a cost per new mistake to compare first-year net value at the observed error rate and the upper end of its 95% Wilson interval. The calculation holds coverage fixed and leaves deferred tickets with staff. If the higher rate erases the gain, Replay calls for human supervision or a more cautious decision. Both checks assume independent, representative tickets.

**What if a routing mistake is expensive?** In **AI Business Case**, enter the average downstream cost per newly introduced mistake, counting mistakes caught by reviewers as zero. Exclude reviewer labor already in the budget. Replay scales the observed new mistakes across all test tickets to your annual volume. It shows the adjusted first-year net, payback and largest whole-cent cost that still leaves a positive first year. The same assumption applies to the rule if priced. No savings are assigned to prevented mistakes. Leave the field blank for the original labor scenario.

**How much of the workload must switch?** Enter a cost per new mistake to compare first-year returns and payback at 25%, 50%, 75% and 100% of the eligible workload. Replay shows the fewest whole tickets per month that would produce a positive first year at your entered volume. It scales labor and new errors together while holding setup and operating costs fixed. Enter all three rule costs to include the keyword rule. Replay withholds these projections for a method that introduces more mistakes than it corrects.

**Why was a ticket left out?** In **AI Pilot Lab**, run ticket routing on your two historical exports. Open **Inspect excluded tickets** to see which earlier decisions were verified too late, which cases share an incident and which subjects overlap. Open either ticket to check the original row. A word match is a precaution against counting related cases twice, not proof of a duplicate. If too few independent tickets remain, inspect the exclusions before trying another export.

**Which approach is more accurate on the same tickets?** In **AI Pilot Lab**, open **Compare the same tickets and inspect evidence**. The chart compares AI, the keyword rule and the original staff decision only where both automated methods suggested a route. Select an outcome to review the tickets behind it. Tickets where only one method suggested a route, or neither did, are shown separately. The overall comparison still includes staff decisions when automation deferred.


**Explore a demo source.** In Home, select a department, then choose a source in the storage chart or legend. Compare its growth, capacity and share alongside department totals. Use the source details to open its inventory or folders when available. Select the same source again to clear focus.

**Test an AI idea.** [Work through AI Studio](#work-through-ai-studio) with fictional tickets first. In your workspace, review the original rows behind a proposed use before running a historical test.

**Follow a relationship.** In personal Atlas, trace a path and center on another file. Open the information icon to see the full location of a connected file. In Explorer, expand **…** in a long folder path to jump to an intermediate folder. Back restores the route. In Explorer, moving up returns keyboard focus to the folder you just left.

## Investigate a dashboard result

- On [Demo Home](https://este729z.github.io/genome-early-access/#home), choose a department, then an owner under **Ownership**. Check how the other panels change. Switch the grouping to platform to see where the selected data lives. Open a supporting record before acting on a cost, exposure or duplicate figure. Missing records mean the impact is unknown. The company and its numbers are fictional.
- Open **Changes, risks and next steps**. Choose a finding, check its owner and open the cited record. Try a segment of the storage trend to see which changes and risks belong to those sources. For example, the archive audit identifies 6 TB for review and keeps 2 TB on legal hold. A review opportunity gives no permission to delete files.
- In **Which sources could fill up?**, choose 1, 3, 6 or 12 months. In **Forecast**, expand the sources projected to reach their limits. The projection continues each source’s average monthly change since the selected comparison date. A source needs all three snapshots and a positive storage limit to qualify.
- Open **Check** in **Forecast**. For Design archive, July’s 38 TB and August’s 42 TB implied 46 TB in September. Open the September record to see the actual 48 TB. That 2 TB underestimate is one historical check. A longer horizon extends the assumption without adding observations.
- In [My workspace](https://este729z.github.io/genome-early-access/#mine), add authorized files and open **Analytics**. Under **Last modified by month**, choose logical size or file count. Select a populated month to inspect its files. The arrow keys skip empty months. The twelve UTC calendar months include the current month. Earlier, future and unknown dates appear separately when present.
- Each month groups today’s files by last modification. It cannot tell you who opened them, what was deleted or how much space they occupied then. For growth, compare dated inventories covering the same scope. For identical contents, open the opportunity and choose **Compare all matching files** to review the entire group before deciding which copies to keep.
- In **Ask**, try “How many files under 100 bytes?” followed by “Now median size”, “Now by folder” and “What if I remove .md files?” on files that include small Markdown documents. Choose the remaining group to continue. The scenario leaves your files untouched. If a calculation fails, resubmit the same question. If the selection changed, select your files again.
- For guided table calculations, use **Keep qualifying groups** after applying a group threshold, then rank by another measure. For a rate, select the denominator. GENOME divides the two totals and multiplies by 100. Groups with a zero denominator have no rank. Use **Continue with highlighted groups** to include ties. Open the contributing rows to check your result.
- From a selection in Ask, choose **What should move and why?** to compare keeping the original with copying to two destinations. Costs include the retained original. Review the owner, retention requirements, rates, free capacity and time window. Recalculate after edits. The comparison does not transfer files or grant permission.

### Follow a potential dependency

In **Data Atlas**, select a file and open **Consequences**. For example, if a summary names a spreadsheet and a board report names the summary, start at the summary. **Upstream** shows the spreadsheet. **Downstream** shows the report. Choose **Both ways** to see the chain. A confirmed reference shows a direct link. A longer chain suggests a possible impact. Neither establishes that moving a file will break a process.

Use **Graph** to follow the steps, **List** to scan matches or **Table** to compare recorded details. Choose **Full paths** to distinguish identical names. In **Timeline**, personal files use modification dates and the demo uses recorded run times in UTC. Undated items appear separately. If a source changed after a report, check whether the report needs refreshing. File dates alone cannot tell you which version was used.

Select a step to inspect its evidence and suggested next check. Review recorded owner, department, application, process or user details where available. **Not recorded** means the evidence is missing. Open the cited passage to check the actual wording. Return to the graph in the same session to resume the selected step, zoom and map position.

### Read a routing pilot’s first-year return

The estimate values staff time released after review, subtracts setup, twelve months of operating costs and the projected cost of new errors, then divides by setup plus twelve months of operations. For example, a modeled $5,000 time benefit with $900 of investment and $2,000 in new error costs gives a $2,100 net benefit and a 233.3% return. These are illustrative figures. Time released does not guarantee cash savings.

If the pilot introduces errors, enter their expected cost. A missing price leaves the estimate incomplete. With no investment cost, the percentage is undefined. When the pilot introduces more errors than it prevents, GENOME withholds the percentage. Check individual cases and compare the simpler rule before deciding.

## Choose a business question

| Goal | Example to explore | Decision the records help you make |
| --- | --- | --- |
| **Business decisions** | [Why did net orders fall?](https://este729z.github.io/genome-early-access/#case-7) | Check sales and returns before revising the forecast. A $75,000 increase in returns outweighed a $60,000 gain in gross orders. |
| **Business decisions** | [Can the controller ship?](https://este729z.github.io/genome-early-access/#case-3) | Check the failed test and expired approval. The valve took 211 ms against a 200 ms limit. The team needs a retest and renewed approval. |
| **Storage costs** | [Which extra copies can we review?](https://este729z.github.io/genome-early-access/#case-1) | Keep 2 TB under legal hold. Send the other 6 TB to the owner for review before removing anything. |
| **Storage costs** | [Where did storage grow fastest?](https://este729z.github.io/genome-early-access/#case-9) | Plan for the design archive’s 10 TB increase. Check the smaller export that grew 50% separately. |
| **Operational risk** | [Who can see the benefits reports?](https://este729z.github.io/genome-early-access/#case-4) | Check the sharing rule against the policy. The link exposed 36 reports to all employees. The records cannot tell you who opened them. |
| **Operational risk** | [What depends on the order file?](https://este729z.github.io/genome-early-access/#case-6) | Test the 03:00 Dispatch job against the new location before moving the order snapshots it reads. |
| **AI Studio** | [Which cases can we use for a trial?](https://este729z.github.io/genome-early-access/#case-2) | Limit the internal search test to 8,400 cleared support cases. Leave 1,600 out pending review. The approval excludes training. |
| **AI Studio** | [Review the demo proposal](https://este729z.github.io/genome-early-access/#ai) | Compare time and errors on the same tasks. Include human review, setup and running costs before deciding whether to expand. |

Under **My files**, choose the task that fits the evidence you have. The results depend on what you select and how much of it GENOME can read.

- **Business decisions** · [Compare totals](https://este729z.github.io/genome-early-access/#mine-ask) in a sales export or [investigate a decision](https://este729z.github.io/genome-early-access/#mine-investigations) in project notes.
- **Storage costs** · [Review extra copies](https://este729z.github.io/genome-early-access/#mine-insights) or [find your largest folders](https://este729z.github.io/genome-early-access/#mine-analytics). Confirm what must be kept before estimating savings.
- **Operational risk** · [Compare two folders](https://este729z.github.io/genome-early-access/#mine-compare) or [follow references](https://este729z.github.io/genome-early-access/#mine-atlas) between files. Check with the application owner before acting on a reference.
- **AI Studio** · [Check historical test inputs](https://este729z.github.io/genome-early-access/#mine-pilot) or [review search coverage](https://este729z.github.io/genome-early-access/#mine-reports) for your selected files. Ask the data owner what use is permitted.

## Find instructions by task

[Use your own files](#open-your-files) · [Search documents](#search-your-documents) · [Trace a decision](#trace-a-decision) · [Follow references](#follow-links-between-files) · [Plan a move](#plan-a-move-and-check-the-copy) · [Migration impact and dependencies](#analyze-migration-impact-and-business-dependencies)

[Dashboard](https://este729z.github.io/genome-early-access/#home) · [Storage and folders](#storage-and-folders) · [Compare business records](#compare-business-records) · [AI pilots](#find-a-use-for-ai) · [Connections](#connect-a-source) · [Desktop](#desktop-preview-guide)

[Read a storage report](#read-a-storage-report) · [Estimate future capacity](#estimate-future-capacity) · [Compare cloud exports](#compare-cloud-exports) · [Use GENOME offline](#offline-access) · [Troubleshoot setup](#first-launch-and-recovery)

## Open your files

**Working with sensitive files**

- Start with a copy of the files you’re authorized to analyze. Leave out private keys, password files and configuration exports containing access tokens.
- For AI Replay, use consistent pseudonyms across intake and outcome records. Preserve case identifiers, timestamps and queue labels needed to compare decisions.
- Before sending a report, notebook or pilot result to someone else, inspect the saved file locally. Check filenames, folder paths, quoted evidence and links for identifying details or embedded access credentials. A successful download does not establish that the file is safe to share.

[Use my own data](https://este729z.github.io/genome-early-access/#mine) opens an empty workspace. Choose files, drop a folder or use the folder picker where available. Select a file type or **Extra copies** to narrow the list. Clear filters and search for a phrase, then select a match to read the highlighted text. **Clear workspace** forgets your selection without editing the originals.

**Getting started.** In My workspace, use the blue **Choose files** button for individual files or **Choose folder** for a directory where supported. The highlighted sidebar item marks your current view in both themes.

Use **/** or the search button to jump to a file, folder or connection in **My workspace**. Matching names stay separate by location. If two chosen folders have the same top-level name, the storage charts use Explorer’s selection numbers to keep their totals and drill-downs separate. A selection number identifies a browser import, not an independent physical copy. Use **Explore** to search inside files, switch to **Data Atlas** for relationships in the same view, or open **Ask GENOME** to return to your current question. Comparing folders appears when suitable paths are available. Select files to reach **AI Studio** or pin a question to see **Saved questions**. Selections and pins last for this tab only.

In the demo, search finds sample sources, owners, investigations and evidence. **Connections** opens the personal connection guide. Personal files never enter the demo.

Select up to **1,500 files per browser workspace**. Comparing two folders supports **500 files total** across the pair. GENOME does not upload their contents. Reloading or leaving the page clears the selection. Use the workspace switcher to keep it while exploring the demo. **Continue this investigation on desktop** can save a local text reminder with your search and filters. Keep it private. Select the original source again in the desktop application.

The browser compares file bytes. If two selections have the same name and contents but their locations are ambiguous, skip the repeat or confirm that they are separate copies. Files with identical bytes in distinct selected folders remain visible. Byte totals describe selections. They do not measure recoverable disk space.

### Check what GENOME could read

**Search coverage** appears with your results. Text, Markdown, CSV, TSV, JSON and JSON Lines can be fully searched when all their text fits. Word, PDF, Excel and PowerPoint are partial previews. Scans, embedded objects, charts and other non-text content can be missed. PDF previews cover up to 40 pages. Each preview accepts up to 8 MiB and returns at most 131,072 characters. Unsupported files are searchable by name. Unreadable files and exclusions are counted separately. A search miss does not rule out a match elsewhere.

**Worth exploring** opens the files and passages behind a finding. Storage and exact contents are measured. Shared names, dates, references, version clues and possible sensitive information are suggestions to review, not AI decisions. The browser samples up to 32,000 preview characters per distinct file and four million in total for these suggestions.

**Find gaps in search coverage.** In Explorer or under an Ask answer, expand the limited coverage list. Search by filename or folder, filter by reading status, and page through all affected files in scope. Open a result to inspect it. A missing match in a preview does not rule out a match elsewhere in the file.

**Retry unreadable files.** Reconnect the drive or make files available offline. In Explorer or Ask, filter the limited coverage list and retry unreadable previews on the visible page. GENOME reads only those previews, then updates discoveries from the available text. Review and resubmit your question after recovery. If a file changed, select it again. This does not repeat duplicate checks.

**Check a larger preview.** In a selection of at least two files, use **Check selected links** when available. Ask and the selection map use the same results, including links found beyond the initial preview. Filenames outside your selection still help rule out ambiguous matches. If a workspace scan stops, **Retry links in these files** checks the selection independently. This recovers reference searches only. A failed focused check leaves earlier results intact.

**Refresh a focused check.** If Ask can no longer verify the selected files’ links, choose **Recheck** to repeat the scan for those files and answer the original question. Other filenames are used to detect ambiguous references.

## Workspace navigation

Choose a destination in the sidebar or open **Menu** on a phone. The highlighted destination and page heading identify the current view. In My workspace, try **Analytics**, **Compare** or **AI Studio** with your own selection. Switch to the demo to explore sample records separately. Press **/** to search the active workspace and **Escape** once to dismiss search, even after typing.

Open **Settings** from the sidebar. Press **Escape** to return to the sidebar control or the phone menu button. Back and Forward close the dialog when you change pages. A link to **#mine-settings** opens Settings over My workspace. The address then shows **#mine**. A link to a view cannot restore files after a reload. On a computer, collapsing the sidebar is remembered when local storage is available. Reset also expands it.

- **Investigations:** select a check, file or matrix cell to follow its recorded connections; ambiguous names remain unresolved. Completed document checks refresh the same selection.
- **Priorities:** open an impact bar or finding to inspect its supporting records and suggested next step. Demo urgency is fictional; personal checks do not estimate business impact.
- **AI Studio** takes you from selected evidence to a review plan. **AI Pilot Lab** contains AI Replay. Use it to compare historical routes with staff decisions and simple rules on the same tickets.
- **History** — Search file modification dates by name and type. In **Recent activity**, filter by text, type or time. Repeat visits share one row. Use **Preview** to check what **Resume** opens, or press Enter in search to resume the first match. Personal file evidence is limited to the current History selection. Changing that selection resets the activity filters. Settings can turn activity off and erase it. Reloading clears the selection and activity.
- **Reports:** filter demo investigations before printing or saving PDF. In My workspace, source, kind, order and detail control both the text preview and all matching pages of the download. Review filenames and evidence before sharing an export.
- **Settings:** appearance, read concurrency, source choice, report detail, activity, date display and Ask suggestion preferences persist on this device when storage is available. Reset restores defaults. Optional on-device AI interpretation is **off by default**; enabling it permits explicit use of an already available browser model, without installing weights or calling an external service. Turning it off or resetting cancels pending interpretation. Deterministic search and calculations remain available. No file contents, names or questions are saved in preferences.
- **Data Mobility:** Overview, Migration, Replication, Archive & Tiering, Policies, Jobs, Verification and Recovery model an explicitly selected source and proposed relative destination. Changed inputs invalidate the preview. Conflicts are held, verification distinguishes loaded evidence from unknown contents, and Jobs reports managed worker availability. Planning and the demo are read-only. Choose **Copy folders** separately to make a real local copy. Personal free space, permissions, unlisted paths and runtime dependencies remain unverified.

### Copy folders

In [My workspace → Data Mobility](https://este729z.github.io/genome-early-access/#mine-mobility), choose **Copy folders**. The planner shortcut opens the same workflow. Choose both folders again, even if you selected files in Explorer. You need a desktop browser with directory picking and writing support, such as a recent Chrome or Edge. The demo and **Plan migration** do not write files.

**Location guide.** Choose this device, a synced folder or a mounted share for guidance. Only the system picker selects the destination. GENOME cannot detect the location type. Changing the guide clears the target, review and approval. No managed worker target is available here.

**Another computer or NAS.** Connect the approved share in your operating system first. Check its location in the system picker. Both folders must appear there and the destination must allow writes. Files pass through this device. The browser cannot connect by server address, accept remote credentials, run unattended or confirm remote sync.

1. Choose a source folder and a separate target folder. Neither may be inside the other. Use folders you control and keep other writers out until verification finishes. Check available space and permissions yourself. A mounted or synced target can send copies to another system through your OS.
2. Check **Where each path goes**. Inspect subfolders, including empty ones, and each file’s relative path, mapped destination, size and source SHA-256. Filtering the list changes only what you see. Approval covers the entire reviewed folder. No copy starts until you approve and choose **Start copy**.
3. Start the copy. GENOME creates a new uniquely named subfolder under the target. Each file is reopened and checked against its approved hash. Keep the tab and this view open. Pause or stop between files to see verified bytes and the next file. **Resume copy** rechecks the source listing and copied files in the same session. **Verify again** rereads the destination.
4. If a check fails, keep the source and inspect the output. Earlier matches describe past reads only. A folder check can fail without identifying a file. Resolve the cause and review and approve a fresh copy. Closing the view, clearing the workspace or reloading discards the session. Completed copies and unfinished output stay on disk. A fresh run uses a new subfolder.

**If the browser says “Can’t open this folder”**, choose **Choose a different folder** and select the specific project subfolder you have permission to read. For a destination, use a separate writable folder outside the source tree. Check both names before you approve the copy. For analysis alone, **My workspace → Choose files** lets you select individual files. GENOME cannot override the browser’s folder restrictions.

Limits per run are 1,500 files, 1,500 subfolders, 128 MiB per file and 2 GiB total. Native names, links and browser access restrictions can prevent a copy. This checks file content and visible folder structure. It does not preserve owners, ACLs or timestamps, change application paths, remove originals, perform ongoing replication or verify application access. Use a dedicated target. The browser cannot guarantee exclusive creation or a point-in-time snapshot. Keep both folders free of concurrent changes, including during later verification.

**Compare destinations and timing.** In Data Mobility, preview the selected source and relative folder, then open **Compare destinations**. Enter up to four destinations with naming rules, free capacity in decimal GB or TB, a transfer limit and optional USD per TB-month and one-time USD per TB. All destinations use the same selected logical bytes and wave limit. Blank inputs remain unknown; demo snapshot capacity is used only when explicitly selected. Inspect affected files, then **Use as target** without changing the source selection. Changed inputs invalidate results.

Choose **View wave schedule** to compare destination timing and an optional available window in minutes. Open a wave or held group and its supporting file mentions. Dependency groups stay together; required missing or held dependencies prevent scheduling. Without a transfer limit, timing stays unknown. Sequential wave durations round up to whole seconds; held bytes, verification, retries and contention are excluded. Capacity and cost use the full selected bytes, including holds. A time fit is not authorization to transfer, switch readers or retire originals. Prices omit requests, source egress, minimum durations, taxes and filesystem overhead. Loaded paths cannot establish destination contents, permissions, retention or runtime behavior. No files move and nothing is sent or saved.

Use the sidebar on a computer or **Menu** on a phone. **Home** shows file counts, size and shortcuts. Adding files from Home opens **Explorer**. **Analytics** opens the storage explorer, and **Priorities** shows findings worth checking. Use **Back** and **Forward** to revisit views in the same tab. Reloading the page clears the in-memory workspace.

**Workspace navigation.** Both workspaces use the same menu. In the demo, save a guided investigation to Notebook, [compare two sample sources](https://este729z.github.io/genome-early-access/#compare), inspect dated assessments or print a report. Demo bookmarks last for the current tab session and stay separate from personal files. In demo Compare, **B − A** shows how much more or less the second source uses. Capacity percentages differ by percentage points (pp). Choose a source name to inspect it. In My workspace, Compare works with folders. Open Settings for appearance, compact layout, reduced motion and help.

Open **Explorer** to choose a group of files, then **Investigations**, **History** or **AI Studio** to work with that selection. In **Investigations**, choose a quick check or **Ask your own question**. After submitting a selection question, expand **Asking across** to filter the included files by name or path and inspect one without changing the selection. The destination check previews potential migration problems without copying files.

For linked questions, Ask may use the first part to locate the topic and show nearby supporting sentences. Check the source before drawing conclusions. When matches exceed the display limit, Ask favors different passages, folders and wording, including possible corrections. A wording difference alone does not prove a conflict.

Pinned excerpts stay tied to the original file. If the source is replaced, becomes unreadable or has inconsistent location markers, reopen the file and search again. A matching name alone cannot restore a citation.

In **Notebook**, search pinned questions and passages, then choose **Review** or **Inspect** to reach the original controls. The results include only the files selected for this search. Before reloading, use **Save** in Notebook. Keep the JSON private. It contains questions, paths, references and fingerprints. Document bodies and results are excluded. To resume, add the same originals at the same paths in My workspace, then choose **Notebook → Resume from file** and review the pins. GENOME compares file contents before restoring. Rerun questions to refresh answers on the saved files. Filters, special routes and comparison context cannot be restored. Files must be at most 32 MiB each and 256 MiB together. In **History**, pick a month to inspect last-modified timestamps for your Explorer selection, or all loaded files when nothing is selected. Use **Jump to month** for older dates in longer timelines and **Next** to page through more than 30 files. Choose a file to open it. These timestamps do not measure storage growth. For measured changes, open **Compare dated inventories** in History. With at least three dated inventories, check the **Same areas** estimate when folders appear or disappear. It compares top-level areas present on both sides of each interval. If an interval has no common area, GENOME withholds this estimate. Check the source paths before attributing a change to growth or cleanup. Load 2–12 complete listings with path and logical byte columns. Enter the actual capture dates and confirm the same storage locations and filters were used. Leave dates blank to omit reports. GENOME sorts the dates. Select a date after the baseline to compare it with the preceding capture. Choose **Larger**, **Smaller**, **Only earlier**, **Only later** or **Same size**, then select a byte count to open the original record. One-sided listings can reflect changes in coverage. A missing entry does not prove deletion, and matching paths do not prove identical contents. For forecasts, use **Compare storage over time** in Explorer. In **Reports**, choose all loaded files or use your Explorer selection. Filter **Findings** by source and kind to review business signals from supported tables, possible deadlines and sensitive patterns. A source filter shows findings supported by that file. It preserves the original totals and related citations from other selected files. Open a row or passage to verify it. **Save filtered findings** downloads a text summary covering matching results across pages. It includes filenames and may include sensitive details. Review before sharing. Large exports flag omitted content. Reports also shows the largest files and how many were searchable. Select a filename to inspect its source. The preview counts logical bytes, not recoverable space. Open **Assessments** to review a file selection by type, size or time since modification. Switch between logical bytes and file count. Select a bar to narrow the list, then pick another group to combine filters. Remove individual filters with × or choose the selection again to reset. **Largest files** and **Ask** use the filtered files. Reloading clears this browser session. Use the desktop application for persistent assessments. Back and Forward switch sections without putting file names or questions in the URL. Closing or reloading the browser requires selecting your files again.

**History → Recent activity.** Filter up to 100 tab entries by time, type or text. Expand a visit to check what **Resume** opens. A personal tool uses the files loaded now. Earlier filters are not restored. File visits use the Explorer selection, or all loaded files if nothing is selected. History counts removed and out-of-scope visits without showing their names. Demo visits stay separate. Reloading clears activity.

**Personal assessments.** After adding files, open Assessments to compare selections, review logical bytes and search coverage, reopen a file, or ask about one selection. Counts reflect the files still in this tab. Browser selections are temporary and do not create saved desktop assessments.

**Revisit an answer.** Choose **Pin in this tab** on a relationship answer and run it again after changing your selection of files. A direct reference may now appear only through other files, or the current evidence may point in the opposite direction. Expand the earlier links and open each current mention. Pinned comparisons describe the results shown, not proof of a changed dependency.

**Appearance.** The browser starts with the theme your device uses. Select the sun or moon in the header to switch between light and dark. Choose **Settings → Appearance → System** to follow the device again. The setting applies to both workspaces and stays on this device when browser storage is available.

## Offline access

At [Get desktop → Browser app](https://este729z.github.io/genome-early-access/#download), wait for **Offline copy checked** before disconnecting. If needed, choose **Prepare offline access** or **Check for updates** online. Updating the app does not save selected files or reopen them for you.

## Search your documents

Ask **What does “Supplier license termination” require?** using an exact phrase from your files. GENOME looks past repeated index entries for nearby wording such as “must” or “required”. It checks up to 128 mentions per file within a shared search limit. Use **Previous matches** or **Next matches** to inspect the other passages. Expand the passage or open the original file to check its meaning. Matches appear in groups of eight. Unread text may contain additional evidence. Try `Are there any exceptions to “Supplier license termination”?` to prioritize possible waivers. When Ask finds separate passages in one file, use **Check possible exception** and **Return to requirement** to compare them. Check the original wording before applying an exception. Ask flags possible conflicts when the displayed passages use opposing instructions for the same actor and action. It cannot decide which policy governs. For file rankings, try `bottom 2 files by size` or `top 10 files by size`. Files tied at the cutoff are included.

**Ask about the cited files.** After a decision or passage answer, choose **Ask about … cited files** or ask “In the cited files, who reviewed the proposal?” GENOME uses the files cited across the answer, including other result pages. The next question can search all available text in those files, beyond the quoted lines. Check the selection and coverage, then use **Switch to all files** to leave it.

**Follow selection progress.** While GENOME checks files, the progress bar counts completed checks and the status updates periodically. You may see the current filename during a slow read. Choose **Pause** to wait after the current read, then **Resume** in this tab. **Cancel** stops the remaining checks. Review the files already added before continuing.

**Recover stalled reads.** When adding files, GENOME can read up to four files at once. If a storage read stalls for 30 seconds, the browser stops that read and continues with the other files. Reconnect your drive or make the files available offline, then choose **Retry text previews**. This restores available text only. A duplicate check that failed still requires selecting the file again.

**Check for missing terms.** In [Ask GENOME](https://este729z.github.io/genome-early-access/#mine-ask), try `Which documents mention “renewal” but are missing at least one of “owner”, “notice” and “approval”?` Replace the words with terms from your records. **Missing terms** lists fully searched files and the terms absent from their extracted text. **Incomplete text** separates files that need review. Select a term’s bar to see which fully searched files lack it. Each count uses only fully searched files mentioning the first phrase. One file may lack several terms. Open a match to see the highlighted wording and which terms were absent from the extracted text. When several terms match, choose one under **Show in text** to highlight its passage in the same file. Expand **Modified** for the exact timestamp when available. Use up to five terms after the first phrase. To narrow a prior result, start with `Which of these files mention`. This check searches literal text. A missing term alone does not establish a missing obligation.

**Count files.** Ask `How many total files?` in your workspace or an imported inventory. Ask `File count by folder` on selected files. The demo identifies when source totals are unavailable.

**Find patterns across folders.** Try “Which filenames appear in at least 3 folders?”, “Which folders contain multiple file types?” or “Which file types span multiple top-level folders?” Open a result to see the files behind it. GENOME counts each different value once per group, even if many files have it. Folder paths and filenames match exactly. Extensions ignore case and files without extensions form a separate type. The totals describe the files you selected. Matching names alone cannot confirm duplicates or recoverable space.

**Rank files within groups.** Try “What is the sum of the top 2 files per extension?” or “If I remove the largest file from each top-level folder, how much remains?” Inspect each group to see which files qualify. A top-level folder includes all its descendants. A containing folder groups only files directly inside it. Files at the root form their own group. A cutoff tie includes all equal sizes for a ranking and requires clarification before exclusions. Scenarios use logical bytes and never change files.

**Compare files that mention the same subject.** In Ask, try “Compare total bytes in West vs East for files containing "renewal"”. Use double quotation marks around the text you want to find. Choose the calculation showing both folders and check the shared terms before proceeding. Open a passage to verify it. The comparison counts whole files with all terms in their checked text. A zero means no verified matches in the available text. Unread or partial files could contain more.

**Compare two groups.** Ask “Compare PDFs and CSVs by count, total size, average and median size” or “Compare "West" with "East" by count and median size”. Each measure has its own difference. The bars show the first measure in the answer. Open either group to inspect its files. For a follow-up like “What’s their average size?”, choose the group to use or combine both. Use exact folder names in quotes.

**Compare ranked groups.** Ask “P90 file size by folder for CSV files”, then “Compare the first folder with the third folder by count and average size”. Only the CSV files from those two groups contribute. Use **Back to ranking** to return. When positions tie, inspect a group directly. You can also compare two ranked file types or filenames.

**Check typical and unusually large files.** Ask “Compare median and P90 sizes TXT vs CSV” or “P95 file size excluding the largest file”. P1 through P100 use nearest rank. For example, P90 is the smallest size at or above 90% of the observations in ascending order. With ten files it is the ninth size. P50 can differ from the median because the median averages both middle values for an even number of files. Use a leading dot for an extension such as .p90.

**Break down your files.** In My workspace, ask `Count, average and median file size by folder`, `P95 file size by extension` or `Storage share by modification month`. Select **Inspect** on a group and ask about **those files** to keep that group in scope. **Back to breakdown** restores the original groups before a new question. Dates use UTC. Sizes are logical bytes. These calculations use selected file metadata, not imported owner records or file contents.

**Follow up on results.** After a ranked file answer, ask `How many are there?` or `And the average?` to use the files behind the displayed groups. After a count or size measurement, try `Now by folder` or `Break that down by month`. Narrow those results with `And the largest 2 files?` or `And how many are bigger than 2 MB?` Ask shows the expanded question and checks the current selection before continuing.

**Check the files inside inventory exports.** In Explorer, select two to twelve complete inventory reports and ask “How many total files?” Compare counts, logical bytes, average sizes and size extremes separately for each report. Try “Average file size by extension” or “What percentage of files are PDF?” Expand Supporting records and select a record to inspect its original values. CSV and TSV record numbers include the header. Entire report shows unfiltered totals, even when the answer uses filters. Overlapping snapshots are kept separate. Choose “Ask about the export files themselves” for the sizes or count of the CSV or TSV files instead.

**Find the largest or smallest files in each group.** Ask “Show the two biggest files in each folder” or “Smallest PDF per quarter modified in 2024”. Open a group to inspect the individual matches. While the group is open, a follow-up such as “What is the average file size?” uses only those files. **Back to breakdown** restores the original results and page. Use **Switch to all files** to start a new workspace question. Ties at the cutoff are included. The percentage uses matching bytes within that group. This also works with inventory reports that provide paths, exact sizes and any requested dates.

**Combine file questions.** Ask “How many files did I add and how much space do they take up together?” Counts describe the loaded selection. They do not identify who created a file. Ask for a breakdown by format with counts and bytes, or ask which file is largest and what share of the total it represents. Inspect the matches before asking a follow-up. For example, ask “How many are over 100 bytes and how large are those combined?” followed by “Which of those are CSVs, and what do they add up to?”

**Preview a removal.** Try “If I dropped the PDFs, what would be left?” Inspect the files included and the files that would remain. This calculation changes nothing. Logical bytes do not establish physical space savings or a lower bill. For names that appear in more than one location, use the full quoted path.

**Compare activity across periods.** Ask `Compare files modified in Q1 2024 vs Q2 2024 by folder` to see the file count and bytes in each period. Open a row to inspect both sets of files. Use separate periods. Month names also work, for example `What is the smallest file modified in February 2024?` Try `Total size and count of PDF files modified in 2024 by folder` or `Median size of files modified in 2024 by quarter and extension`. Select a group to inspect its files. You can also use `modified in Q1 2024`, `modified in 2024-02` or `modified between 2024-02-01 and 2024-03-31`. Both boundary dates are included. These calculations group current files by their last modification date in UTC. They do not reconstruct past storage use.

**Filter folders by their contents.** Ask `Which folders use over 1 GB?` to add up file sizes before applying the limit. Ask `Which folders have at least 2 PDF files over 10 MB?` to filter individual PDFs first, then count them in each folder. Try `Compare storage by folder for PDFs and CSVs` to see separate figures by type. Open a group to inspect its files. Folder totals cover immediate parents only. A selection of files cannot establish which directories are empty.

**Compare percentages.** `What percentage of files in each folder are PDFs?` uses all files in each folder as its denominator. `Percentage of PDF files by folder` shows how all matching PDFs are distributed. To compare bytes, ask `Percentage of storage used by PDFs in each folder`. Folders with zero total bytes have no defined byte percentage. Open a result to inspect the files behind it.

**Find what drives storage.** Ask `Which folders account for 80% of storage?`, `Top 3 folders by total size` or `Compare .stl and .dxf by total size`. Folder groups use immediate parents. Percentages use the matching selection, and cutoffs include tied groups. Open a group to review the files behind it.

**Measure storage concentration.** Ask `What share of storage do the 3 largest files use?` or `What percentage of files are PDFs?` Select either result to see its files. Ask `How much space do those use?` to total that selection. Rankings include ties. Storage shares use logical file sizes and cannot establish physical savings. A zero-byte total has no storage percentage.

**Combine conditions in Ask.** Try `Which are the three largest .dwg files over 1 MB modified since 2025-01-01 in folder "Design" and their combined size?` Replace the extension, date and folder with your own. Dates use UTC. The total includes all files tied at the cutoff. Use a compound extension like `.tar.gz` to narrow the results further.

**Check one folder in Ask.** Try `What is the smallest file in folder "Sales"?` If several folders have that name, quote a full path such as `"West/Sales"` or use `"./Sales"` for a top-level folder. A folder missing from your selection has no verified total. A result of zero matching files applies only to a folder found in that selection.

**Choose a table by name.** Ask `Sum amount_usd in budget-2026.csv by month`. Use quotes around a name with spaces. When names repeat, inspect each location or specify the path, such as `Finance/budget-2026.csv`. For folders, try `Compare Household/Finance with Household/Backup/Finance`.

**Return to your investigation.** Open supporting evidence from Reports or Notebook. Use the close control or browser Back to return to the previous report or notebook entry.

**Compare storage in Ask.** Choose a folder with subfolders in [My workspace](https://este729z.github.io/genome-early-access/#mine). Ask “Compare folder "Design" and folder "Finance" by size” or “Compare file counts in "Design" vs "Finance"” using your own folder names. Use full paths for ambiguous names. For file types, try “Which takes more space, PDFs or CSVs?” Select a side to inspect its files. Folder comparisons show up to six file types with the biggest differences. Sizes are logical bytes, including repeated copies.

**Check two folder trees.** Ask “Which files differ between ‘Design’ and ‘Finance’?” Substitute two folder names or full paths from your selection. Choose a group to open the underlying files. GENOME compares exact, case-sensitive paths relative to each folder. Equal byte counts cannot confirm equal contents. An entry on one side alone may reflect incomplete selection.

**Verify matching files.** For equal-size pairs, choose **Compare bytes**. GENOME reads both selected copies locally in chunks and stops at the first mismatch in each pair. Inspect **Different contents** for the byte position or **Identical contents** for full matches. If a read fails, choose **Retry** to check only failed pairs from the same selection. **Recheck all** repeats every comparison. After editing files, select the folders again. Cancel leaves previous results intact. This verifies file contents only, excluding permissions and other metadata.

**Ask about your files.** In My workspace, ask “What is the smallest file?”, “What are my 3 largest PDFs?” or “What is the median file size?” GENOME checks the current selection or all loaded files, including zero-byte files and ties. Minor spelling errors in common file questions are supported. For other questions, Ask can show relevant passages from available previews. Verify them in the originals. Browser search is local and cannot answer every question or read unselected files.

**Ask several file questions together.** Try “How many files are over 20 MB and what is their total size?” or “Show the smallest, largest and median file size.” Select an answer to see its supporting files. Up to six compatible file measurements can be combined. Each question uses the active file selection.

**Try Quick Questions.** Open [Ask GENOME](https://este729z.github.io/genome-early-access/#mine-ask) after choosing files. Search 50 questions or select one of ten categories. Choose **Ask** for a calculation or evidence check without a language model. Use **Edit question** to change the supplied parameters, such as a folder or date. Editing the wording itself switches to free text. The star saves a favorite question on this device when storage is available. **Recent** keeps question identifiers in this tab while activity history is enabled. Neither list saves your edits.

Try a total, then the largest files. Open a bar to inspect the first supporting file. Check the chart label. File sizes are in bytes, while evidence charts count cited files per result. Forecasts need historical measurements. Sharing, access, retention and AI permissions need records that identify the dataset, date and decision or event. A matching passage alone cannot prove permission. For example, a sharing export with columns `dataset,principal,permission,date` identifies recorded grants. Use the exact dataset name and dates like `2026-06-01`. Check current permissions at the source. The demo uses example data.

**Use AI Assistant with server data.** AI Assistant is experimental. Open the cited sources and verify calculations before acting on an answer. On the public site, choose **AI Assistant** and enter the HTTPS address provided by your GENOME administrator. Check the destination before opening it. Sign in there. The public tab never sends its files, selection, questions or credentials to that server. For offline work, stay with Quick Questions.

On a server with AI Assistant enabled, open **AI Models & Connections**. An administrator configures approved models in server Settings. Options include OpenAI, Anthropic Claude, Google Gemini, Azure OpenAI, Amazon Bedrock, Ollama and compatible endpoints. Availability depends on your deployment and permissions. Choose an approved model, review which information it can receive and ask about data available to your signed-in account. For external models, review and authorize sharing before sending. Never paste an API key into a question or into the public site.

**Compare groups of files.** In Ask, use **Choose a calculation** to review available breakdowns for your question. Compare folders, filenames or file types by total size, counts, averages, medians or shares. Check the displayed filters and ordering. Shares use the filtered population. Inspect a group to continue with its files. After ranking groups, ask “Average size in the second group” or “What share of bytes does the first folder use?” The selected group stays in scope. Its shares use all matching files from the original ranking. Choose a tied group explicitly using **Inspect**. **Back to ranking** restores the original comparison if the files are unchanged. An installed browser model can propose a specific ranked position. Equal values at that position are shown together.

**Plan capacity across resources.** In Ask, open **Analyze a table**, choose your export, then expand **Plan capacity across resources**. Supply these columns.

```csv
resource,date,unit,demand,capacity,lead_days,reserve_pct,order_step
```

Use at least five unique YYYY-MM-DD snapshots per resource, with the same final date. Demand and installed capacity must be comparable quantities in one consistent unit per resource, such as GiB for memory, Mbps for a link or IOPS at a specified latency for storage. Use a positive purchase increment in the same unit, a reserve percentage below 100 and whole lead days. The latest row sets planning assumptions. Use stable resource identities and measurement definitions. The estimate covers the complete selected table.

Choose 1–3,650 days from the last snapshot. Compare demand growth over the full period, the most recent interval or no growth. Negative growth is treated as flat. The threshold date is the first whole day at or above capacity after reserving headroom. For existing pressure the date is the first observation in the current run at or over each reading’s limit. Order dates subtract current lead days. The proposed addition rounds up to whole increments sufficient to meet projected demand including reserve. At exact equality the reserve is reached and no additional capacity is required to meet that horizon.

Inspect the forecast errors and reopen source cells before making a purchase. Errors use successive one-observation forecasts starting with the third reading. These scenarios do not predict workload changes, account for supplier delays or initiate orders.

**Check continuity before a handover.** In Ask → Analyze a table, choose a current roster and open **Who could cover each process?** Use columns `process,system,maintainer_id,backup_id,support_status` and optionally `runbook_id`. Use consistent, case-sensitive IDs and one person per field. Repeat the process and system for additional people. Use supported, unsupported, end-of-life or unknown for support status. Compare today's assignments with a departure, filter affected processes or conflicting support records, and open the cells behind each finding. A second listing for the same person adds no cover. Missing assignments do not prove nobody has the skills. Check the current runbook and rehearse a handover before relying on a backup.

**Plan recovery after ransomware.** In Ask → Analyze a table, open a complete current incident snapshot and choose **Plan recovery after ransomware**. Provide one row per system with columns `process,system,depends_on,status,priority,backup_verified,containment_verified,restore_tested`. Use exact system IDs separated by | for prerequisites. A blank dependency cell means no prerequisites. Use affected, operational or unknown and priorities 1 (highest) to 5. Record yes, no or unknown for each check. Mark a backup verified only after independent confirmation that it is clean and suitable.

Review the proposed one-team sequence alongside holds. Prerequisites inherit the most urgent eligible dependent priority. Among equally urgent candidates the original priority then row order breaks ties. A reported operational service still needs confirmed containment. Recheck it after any prerequisite recovery. Follow dependencies or open the original cells to check a decision. Missing systems, cycles and unverified recovery checks block dependent work. The plan uses supplied records and never runs restore commands. Require incident lead approval and validation after each step. Refresh the snapshot when conditions change.

**Sequence application migrations.** In Ask → Analyze a table, choose a plan with columns `application,process,depends_on,conflicts_with,bytes,earliest,latest,approved`. Use one row per application, unique IDs and | between multiple dependencies or conflicts. A blank list means none. Use whole bytes and inclusive maintenance window numbers 1–1,500. Only an explicit yes is eligible. Enter sustained Mbps and usable minutes per window. GENOME keeps each application in one window, separates conflicts and schedules prerequisites in earlier windows. Deadlines and then row order decide between eligible applications.

Select an application to inspect its process, dependencies, conflicts and source cells. Change the bandwidth or give an application and its prerequisites precedence. **Changes** compares each assignment against the first plan in this view. A hold describes this schedule and may be resolved by another order. Reserve validation and recovery time outside the entered transfer budget. The planner cannot grant approval or move data.

**Compare groups.** Group a calculation by one or two columns. Overall recalculates each measure from included rows after exclusions. Open **Compare groups** for the equal-weight group mean and median. Select the groups above, below or exactly at the mean to inspect their source rows or run another calculation. This compares unrounded values. If any group is undefined, its measure cannot be compared.

**Check who or what leads.** In Ask → Analyze a table, a question like “Who spent the most minutes on closed tickets?” groups by the person field when one is clear. If there are multiple roles, specify a field such as “Total minutes by agent for closed tickets”. For short codes, name the column, for example “Total weight for Grade A”. Check the proposed filters and grouping against the source rows before relying on the result.

**Choose a source.** Name a selected CSV, TSV or XLSX file in your question. Put filenames with spaces in quotes. If a name matches more than one file, specify its path in the selection or narrow the selection in Explorer. If several tables match, select **Review** beside the intended file or sheet. Check its headers and units. **Calculate separately** keeps results apart. To ask a follow-up, work in one table.

**Review and correct a calculation.** Choose **Match columns** to see the starting rows, measures and how many rows each filter keeps. Check blanks and use **Edit filter** if no rows match. After a follow-up, check which filters changed or stayed. Choose **Calculate** again after edits. Compare up to six calculations, including the current one, in this open table. Earlier results open read-only with their own source rows. Choose **Return to calculation** to continue. Changing tables or replacing the selection clears this comparison.

**Check an on-device suggestion.** When **Suggest calculation** is available, compare its proposal with your question before choosing **Calculate**. If Ask can match the question independently to the columns, it checks the measure, grouping, filter values, ranking and calculation steps. For example, a minimum price and a minimum quantity must stay with their respective columns. The same conditions can appear in a different order. A proposal can still misinterpret an ambiguous question. A conflicting proposal leaves the earlier controls in place and produces no new result.

**Recover a follow-up.** When offered, inspect the included rows and open a cell to check its source. Choose **Use these … rows** to fix the starting set to those rows. The visible measures, filters and grouping remain editable. Correct them and select **Calculate**. Removing a filter cannot add rows outside that set. **Restore all rows** resets the open table. If a rank, exclusion or group condition needs review, use **Resume last calculation** and select the intended group from its evidence. Editing the question or switching tables dismisses the recovery controls.

**Narrow a reviewed result.** With columns `shift`, `sector` and `loads`, ask “In shifts.csv, total loads for Day”. Review the file and the Day filter, then choose **Calculate**. In **Question about this table**, ask “Of those, how much was from North?” Choose **Match columns** and check that both Day and North appear as filters before calculating. For a rank or group threshold, select the rows to keep first. Filtering again before applying a group threshold can change which groups qualify. If a follow-up fails, check the scope after **Resume last calculation**, or calculate the starting result again before narrowing it.

**Refine a table calculation.** After “Average power by area”, try “Now just batteries” and “And charge instead?” on a table with area, equipment class, power and charge. The second follow-up keeps the average, area grouping and class filter. Exact labels take priority over inferred plurals. Check the measure, filters and grouping at each step. Before regrouping a ranked or thresholded result, select the rows to keep or restate the conditions for the new groups.

**Check units and correct a match.** With a column named `soak_ms`, try “Count rows where soak is at least 1.25 seconds”. **Match columns** shows 1.25 seconds = 1250 ms. Supported time and byte thresholds require a clear unit and an exact conversion. MB and MiB differ. If the match is unclear, check the source, set the controls manually in the column’s units and **Calculate** again before asking a follow-up. **Resume last calculation**, when offered, restores the previous result and discards pending edits.

**Run two steps together.** In Ask → Analyze a table, try “Which depot has the highest total crates, then average crates by shift?” using your own column names. Review the ranking and the second calculation before selecting **Calculate**. Ties require you to choose a group. Review ranking evidence to see the other groups. Follow-ups use only the winning rows until you restore all rows.

**Repeat a calculation on another table.** In **Ask → Analyze a table**, include both files in your selection. Calculate on the first table, then choose **Use calculation on another table**. Select a file or another sheet and match each field to a distinct column with the same meaning and units. For example, match Depot to Site and Crates to Boxes only if they measure the same thing. Choose **Review mapped calculation**, check the filters and units, then **Calculate**. A ranking runs again on the new table. Inspect a group to see the rows behind its result.

The new calculation starts from the target table. It carries over the steps and conditions, without copying selected rows or converting units. If a field or value is missing, or the detected currency changes, review the target before continuing. For a manual subset, restore all rows first.

**Filter by date or range.** Use a column containing complete YYYY-MM-DD dates. Try “total volume filed between 2024-02-29 and 2024-03-01 by location” on a table with Volume, Filed and Location. Between includes both ends. For decimal values, “count rows volume between 12 and 19” works the same way. You can edit each bound before running.

**Filter groups after calculating.** Ask “Which departments had average hours above 10?” to keep every row of each qualifying department, including shorter shifts. “Average hours by department where hours > 10” instead removes short shifts first. Check **Keep groups where first measure** before calculating. GENOME compares unrounded values, reports undefined groups separately and ranks only the remaining groups. Inspect a group or continue with its rows. Percentage shares still use the original starting total.

**Compare with a baseline.** Under **Add filter**, choose a numeric column and **above average**, **below average**, **above median** or **below median**. Ask calculates the reference from every starting row, before other filters. Use **Inspect baseline rows** to check it. To change the baseline, first select **Continue with included rows**.

**Count and follow records.** A complete, unique identifier like `VisitID` lets Ask treat a visit as one row. With repeated identifiers, choose a row count or a distinct count. After ranking groups, a follow-up can use the top or bottom group as its input. Review the first step and resolve ties before continuing. Unknown business vocabulary may still require selecting the corresponding columns manually.

**Compare two groups.** Ask “total hours for Support versus Sales by region” or choose **Group by** and **Compare two groups**. Choose which side is the baseline. Add **Then by** for a matched comparison in each region. Click any measured value to inspect the original rows and continue within that group. Filters apply to both sides. Missing records remain unknown. Differences use unrounded numbers. Relative change divides the difference by the right side only when positive. Rates and shares use percentage points.

**Check migration impact.** In Ask → Analyze a table, choose one run with a row per application per UTC minute. Use `run_id, application, process, minute_utc, transfer_mbps, latency_ms, limit_ms, active_users, busy_pct, changed_files, depends_on`. Supply exact minutes like `2026-06-30T09:00:00Z`, whole nonnegative measurements, a positive latency limit, busy percentage from 0 to 100 and up to 50 pipe-separated prerequisite application IDs. Changed files are an interval count, not a list of unique files.

Compare active minutes with the last idle minute for the same application. Missing minutes invalidate that comparison. Select a sample to inspect process dependencies, the supporting rows and any changed links. Concurrent activity cannot prove causation. For complete local CSV or TSV files up to 256,000 bytes, choose an updated UTF-8 export with unchanged history and appended measurements. That file stays in this panel. Restore workspace measurements to discard the update. The 500-row table limit applies. Where supported, **Watch a local export every 30 seconds** asks for read access to the same named export. Keep the panel open and visible. No file handle is saved. Monitoring stops on a changed history, revoked access, a closed panel or a hidden tab at the next check. Restart by selecting the file again. GENOME analyzes supplied measurements without controlling the transfer or cutover.

**Trace file changes during transfer.** To review particular files, add `file_path, source_sha256, target_sha256`. Repeat the same minute’s measurements once per exact path. Keep run, application, process and measurements identical across those rows. Supply full SHA-256 values from your inventory. Leave the target digest empty if unavailable. For an unlisted sample, leave all three fields blank on a single row.

**File checks** flags reported digest mismatches, missing target digests and changed source content at the same application and path in consecutive minutes. Follow a filename to its path and hashes or open its earlier digest. Measurements count once per application-minute. The reported interval count may cover more files. GENOME cannot establish deletion, hash the remote files or certify a transfer from this export.

**Follow file changes without rescanning storage.** In Ask → Analyze a table, open a complete CSV or TSV with a single plain header line `stream_id,sequence,event_id,object_id,action,path,size_bytes`. Use one authorized stream with stable object and event IDs, consecutive whole sequence numbers, and actions `create`, `modify`, `rename` or `delete`. Only deletion may omit the size. Start at any known sequence. Earlier history is unknown.

Open **Watch file changes**. Filter by action, growth or exact path prefix. A rename matches either observed path. Inspect the event and its predecessor. **Mark matching changes reviewed** leaves other alerts untouched. This state stays in the open view.

Choose an updated export or, where available, watch the same named file every 30 seconds. Keep the original content intact and append newline-terminated records. The reader checks the complete prefix and processes only appended events. Exact retries are ignored. A gap or conflict rejects the entire update. Restore missing events in sequence, then reselect the corrected export. Use **Restore original events** to discard updates. Up to 500 distinct events and 256,000 bytes. Monitoring requires an open visible panel. The feed must come from an authorized producer. GENOME does not subscribe directly to your storage system.

**Find the right table from Ask.** A matching question such as “total hours by company” can suggest a calculation in the answer. Review its columns and filters. Choose **Calculate and inspect** for one match or **Calculate separately** for several. Each result keeps its own units, row count and source. Tables stay separate by default. To pool records, expand **Analyze tables together**, check the exports you want and choose **Review combined rows**. You can also choose **Select multiple tables** in the table picker. Check the source list, units and date ranges before selecting **Calculate**. Every row counts, including repeats. The overlap warning detects rows with matching values across all columns after trimming surrounding spaces. It cannot detect every repeated business record. The calculation uses the original rows, so a pooled average is weighted by row count. Inspect a result to open each contributing cell in its original file. Choose up to 12 complete tables with matching column names in any order, totaling at most 500 rows, 32,000 data cells and 900,000 text characters (workbook text counts per selected sheet). Open a result to inspect its rows, then continue with a group or refine the calculation. Automatic matching considers up to 12 selected files, 20 sheets, 900,000 text characters and 32,000 cells. Choose **Browse all tables** or narrow your selection to check others.

**Inspect specialized records.** Open a complete UTF-8 file in Explorer. Above the original text, **Inspect evidence** shows up to 32 checks, flagged records first. For supported files the browser can review these records locally.

- **Engineering** · GeoJSON FeatureCollection coordinate ranges, missing geometry and repeated IDs for simple and multi geometries.
- **Manufacturing** · ASCII STL facet counts and edges appearing other than twice, using exact coordinate text.
- **Research** · Jupyter v4 notebook code cells, saved errors and absent execution counts. No code runs.
- **Media** · WebVTT cue overlap and active time without double-counting.
- **Healthcare** · FHIR JSON resource bundles with exact reference matches against entry URLs. No external lookups or clinical interpretation.
- **Finance** · Single-account bank, cash and card QIF net amounts and split discrepancies.
- **Legal** · LEDES1998B invoice and line total comparisons by firm and client in .ledes or .txt files.

Use plain dot decimals with up to two fractional digits for amounts. Results apply to the displayed records only. These focused checks do not certify format compliance. Files beyond the complete preview limit of 131,072 characters receive no format totals. Review the original evidence, especially ambiguous or missing references.

**Combine alternatives.** In Ask, use exact values from one column together, for example “total kilos for Pine or Hill” or “average kilos excluding Pine and Hill by grade”. Review the included or excluded values before calculating. Add or remove alternatives in the filter editor. Different columns are separate conditions that must all hold. Use a new calculation to compare alternatives across different fields.

**Review the distribution.** Ask for “P90 latency by region” or “25th percentile of hours and P75 hours” using your numeric columns. Adjust the percentile from 0 to 100 and inspect the underlying rows. GENOME sorts the filtered values within each group and interpolates at (row count − 1) × percentile / 100 from the lowest value. P50 is the median. P0 and P100 are the minimum and maximum.

**Review business calculations.** Ask can propose totals by category, compare periods and rank groups using the columns in your selection. Review the proposed measure and filters before calculating. For example, “rank branches by total profit, highest first” uses revenue minus cost when the two fields are unambiguous. Margin divides that difference by positive revenue. For recognized monetary fields, Ask checks currency labels before applying an amount threshold or combining values. For example, filter to USD before asking which costs exceed 50. In direct Ask, “total revenue by Currency” keeps currency totals separate without comparing their sizes. For mixed exports, try “total profit for USD” or filter the Currency column. Shares and benchmark calculations also check the starting rows. No exchange rate is applied. Confirm currency, accounting scope and period before relying on either measure. For two numeric measures, “cost per load” divides total cost by total loads, even when you ask for average cost per load. It does not average individual row ratios. A category or identifier after “per” groups results instead. Per-unit revenue uses total revenue divided by units sold. An item count and a row count can differ.

Ask can match full calendar names to abbreviated month and day columns. Weekend means Saturday and Sunday. A day label alone does not establish who worked a shift. Period comparisons use the starting value as the reference for percentage change. Ask for up to six decimal places. Rounding affects display only, with halfway values rounded away from zero.

**Name your own measures.** After calculating, open **Reuse a calculation in Ask**. For example, use Ratio as percent with rooms sold divided by rooms available, save the measure as “occupancy”, then ask “Which hotel and date had the highest occupancy?” Inspect the formula and source rows. A name remembers the calculation for the current open table only. It does not save filters, carry rows to a different table or train a model. Use **Remove** beside a definition to forget it.

**Find the right table.** In a browser with the local model interface, choose **Find a calculation on this device**. You can compare its interpretation with any offline suggestions. GENOME checks for an already installed English model. Your question and column names and types are used on the device. File names and row values are not added. It considers up to eight different column layouts within the automatic table review limits. Select a matching source, check the proposed formula and filters, then choose **Calculate**. GENOME checks proposed categories against the selected rows locally. Review any spelling or plural matches shown in the suggestion. Use quotes for exact labels. Missing or ambiguous values require clarification, including values to exclude. Inspect the original rows to confirm the interpretation. You can cancel or choose a table manually without a model.

**Check what one row represents.** For an average per record within each group, use a complete, unique identifier. If the same code appears on several lines, clarify whether to count individual rows or distinct records before comparing groups.

**Compare calendar months.** With one complete date column (YYYY-MM-DD) in a single year and no competing month or period column, group a measure by calendar month or compare two months. For example, ask “How did revenue change from February to March?” Open the evidence to check the original dates. For multiple years, specify exact date ranges instead.

**Inspect a ranking.** Ask for the top or bottom groups by a measure, or choose **First N with ties** in the table analysis controls. GENOME highlights groups tied at the cutoff and keeps the rest of the table available. Review the selected column when the words in the question appear in a different order from the header.

**Inspect dispersion calculations.** Ask for **range** (maximum minus minimum), **IQR** (P75 minus P25), **mean absolute deviation** (average absolute distance from the mean), or **median absolute deviation** (raw median absolute distance from the median, without scaling). Quartiles use the interpolation rule above. Arithmetic retains exact rational values until final display rounding; it never subtracts rounded quartiles. “MAD” alone requires clarification. Inspect a result, then its center, percentile bracket or farthest observations to reopen cited source cells. **Show all group evidence** restores the full evidence view. **Continue with this group** retains all included group rows rather than just the bracket. Follow with “now depth m instead” using your field name to retain the operation on that group. After an ambiguous question, **Resume last calculation** restores the previous result and scope. One observation has zero spread. Results describe only the reviewed rows, in source units; they do not establish statistical uncertainty.

**Review deductions.** In Analyze a table, choose a monetary measure and use **Subtract** to include up to four other monetary columns. For example, ask “Revenue after refunds by region”, then “And just for February?” and “What share of that total came from the East?” Review the formula before calculating. Use gross revenue, positive deductions and costs that exclude those deductions. Negative adjustments require review. The evidence includes each operand.

**Business terms and calculations.** In a selected table, **Match columns** can recognize split field names such as UnitCostUSD from “unit cost” when there is no competing column. When Ask cannot resolve a word, choose its meaning in the current table. You can remove the mapping at any time. Reopening the table clears the mappings. Review the proposed calculation before running it. For paired measures, check field order. Difference subtracts the second sum from the first. Rate divides the first sum by the second and displays a percentage. A weighted mean uses the second column as nonnegative weights. Sum of products multiplies the two values in each row before summing. Zero denominators are undefined.

**Can we retire this storage?** In Ask → Analyze a table, select a retirement register and enter the full quiet period your organization requires. Review each source, open blockers and select a field to inspect its original row. This is a read-only assessment of supplied records. It cannot discover omitted systems, validate signatures, verify external references or authorize retirement.

Use one CSV, TSV or workbook sheet with columns `source,date,check,subject,result,owner,evidence`. Use stable source IDs, UTC calendar dates (YYYY-MM-DD), accountable owners and traceable evidence references. Leave subject empty except for consumer IDs. Use the exact codes below.

- For each known **consumer**, record its cutover date and `moved` or `retired`. Other states block retirement. Include dormant jobs and external consumers. The latest state through the review date must predate the quiet period.
- For **access**, supply one total per source per complete UTC day covering all access paths. A missing day is unknown. Every count must be zero.
- On the review date, include four checks per source. **inventory** gives the independent consumer count (including cutovers), **dependencies** requires `clear`, **rollback** requires `tested` with restore evidence, and **approval** requires `approved`. A count match alone cannot verify identities.
- One record per source, check, subject and day. Later dates are excluded. Correct gaps in the register and select the revised file to reassess. Review retention obligations separately.

**Review a business split.** In Ask → Analyze a table, open the asset inventory. Expand **Review a business split**, set the transfer date and choose the matching CSV or TSV access plan. Both exports must be in the current selection. Open holds, shared content or access changes. Follow dependencies and matching copies, inspect a decision and select a field to reopen its original row. Change the date and select the plan again to test another cutover.

- Inventory columns: `snapshot,asset_id,path,sha256,entity,owner,grants,depends_on,sharing_ref`. One unique asset per row. Entity is its intended destination. Grants is the expected number of access records including removals. Separate prerequisites with |. For cross-entity references use `asset_id::principal_id` to identify the required account. Copies with equal reported SHA-256 digests across entities need a common sharing decision reference.
- Access columns: `snapshot,asset_id,principal_id,entity,current,planned,approved,decision_ref,exception_ref,valid_from,valid_until`. Use one row per asset, account entity and stable principal ID, including removed and newly required access. Use effective levels none, read, write or admin. Cross-entity access needs an exception reference and inclusive YYYY-MM-DD dates. Use identical snapshot and identifier spelling throughout.
- This planning check compares supplied exports, up to 500 rows each. It does not read live permissions, validate approvals or change data. Resolve inherited permissions and group membership before export. Check for omitted users, unreported dependencies and stale digests with owners. Repair discrepancies in the plan and review fresh exports together.

**Test a change before you make it.** In your relationship rules, add an optional `required_available` column. For example, an order process might need one working app and the app might need one of two storage locations. Set 1 on each of those rules. Leave an unknown requirement blank. GENOME counts distinct linked targets, even when several rows describe the same pair.

Under **Entities**, select a target and choose **Simulate change**. Combine outages or remove access on a single link, then trace affected processes back to the rules and records. Save one scenario for comparison in this view, undo changes or reset. Loss, retirement and moves without redirects assume the target becomes unreachable. Only declared requirements propagate, from target back to dependent. Existing shortfalls may reflect missing rows. These estimates cannot verify actual failover or change your systems.

**Apply your relationship rules.** Select a complete data export and a separate CSV or TSV model together. In **Ask → Analyze a table**, open the data export and choose **Apply your relationship rules**. Each model row names the two types of entity, the columns containing their IDs, what connects them, and the minimum and maximum number of distinct targets allowed for each source.

```csv
source_type,source_column,relationship,target_type,target_column,minimum,maximum
Process,Job,requires,Service,Endpoint,1,
Service,Endpoint,owned by,Team,Owner,1,1
```

This example expects each process to use at least one service and each service to have exactly one team. Replace Job, Endpoint and Owner with your exact data headers. Choose your own names and limits. An empty maximum allows any number. Use up to 20 rules and 500 data rows. IDs are case-sensitive after trimming. An ID shared by different types stays distinct. Repeated links count once and retain their source rows. Use consistent types to follow paths between relationships.

Open an exception to inspect the original rule and data. A missing link may mean incomplete records. Only observed IDs are checked. Keep your model file and select it with a later export to reassess. GENOME does not change the export or automatically authorize any action.

**Compare records across two exports.** In Ask → Analyze a table → Analyze tables together, select two complete exports with the same headers. Choose **Review combined rows**, then **Compare records by ID**. Use one or two fields that uniquely identify each row in both tables. GENOME compares text after trimming outer spaces. Open a changed record to check values in each source. Choose **Analyze A** or **Analyze B** to calculate only on that side of the selected group. The combined calculation still includes every row until you select a side. File order does not establish which version is newer.

**Ask about your table.** In Ask, open **Analyze a table** and select a complete CSV, TSV or visible workbook sheet with unique headers, up to 500 rows and 80 columns. Try “total crates by depot” with your own column names. **Match columns** works offline. It checks column names and values in the selected rows. Use double quotes to keep names with punctuation or special meanings intact, for example `total crates for depot "A.B"`. Copy the spelling and capitalization exactly. Include the column name if a label appears in more than one column. Try “total crates by depot excluding Night where crates >= 10” or “which depot has the lowest average crates?” Follow with “and only East” to refine the last calculation in this table. Check the proposed columns, filters and order before calculating. When categories overlap, specify the filter column. Numeric = and != compare decimal values. Use “and” to narrow earlier filters. After “days >= 8”, “and days under 20” keeps both bounds. Start with “instead” or “what about” to switch a filter on the same field. Other fields stay in scope. Continuing with a group narrows the rows available to the next calculation. **Highest first** and **Lowest first** sort on the first measure. Highlight a rank to inspect ties. For a grouped percentage, check **Percentage of** before calculating. “What percentage of records were Fixed at each workshop?” uses each workshop’s own starting rows, including workshops with zero fixes. “Share of Fixed records by workshop” divides by all matching records. Choose **All starting rows** to measure contributions against the original selection. **Base for** opens the denominator for a specific group. With a numeric measure, percentages use totals of that column. A zero denominator is undefined. To narrow the starting rows first, try “Of Radio records, what percentage were Fixed?” Use **Review starting rows** to inspect the selection. **Inspect denominator** shows the underlying rows. Totals with negative amounts are unavailable for percentage shares. On-device interpretation can reuse the last reviewed operation and filters in the same table. Previous filter values are retained locally outside the model. After a failed or canceled question, choose **Resume last calculation** to restore the last successful calculation within the same selection. Where an installed browser model is available, **Suggest calculation** uses your question and column names on device. For one selected table, the model can retry missing column names once. It cannot change the requested operations or filters during that retry. Check every proposal or choose measures directly. Combine up to three measures, three conditions and two grouping columns. Text matches are case-sensitive. Ratios divide sums. Arithmetic requires complete plain numbers with up to six decimal places. Results are rounded to six places in source units. Excluding a largest or smallest row stops on ties. **Calculate** ranks groups by the first measure. Inspect a group to reopen individual cells, including excluded rows. Continue with retained rows or restore the full table.

**Measure business outcomes.** In My workspace choose a CSV or TSV export, open Ask with a blank question and expand **Measure business outcomes**. Choose the initiative and observed month. Open **Check inputs and calculations** to verify any measurement. Reselect an updated export to include new months.

Example with increasing workload and lower cost per case

```csv
month,initiative,phase,currency,cases,ai_cases,exceptions,labor_minutes,operating_cost,change_cost,storage_gib
2026-07,Claims,baseline,USD,1000,0,50,10000,5000,0,100
2026-08,Claims,observed,USD,1500,900,60,12000,6000,900,120
2026-09,Claims,observed,USD,2000,1600,60,14000,7000,500,140
```

Use one baseline followed by observed months for each initiative. Include one row per reported month, one currency using two decimal places per initiative, whole case counts, and operating and change costs in currency units. Use zero baseline change cost. Include all relevant costs once, including human review. Optional columns are AI-assisted cases, cases with exceptions, total labor minutes and end-of-month storage GiB. Use the column names shown above. Count each case once per indicator. Productivity is cases divided by recorded labor hours. Leave unknown optional values blank. Missing months are never filled in.

August spending increased by USD 1,900 including the change cost. Cost per case fell by USD 0.40, and the exception rate fell from 5% to 4% despite ten more exceptions. Applying July’s unit cost to August volume implies USD 600 less spending than that scenario. It is an estimate, not a cash saving or proof of causation. Compare similar work and review case mix and changes in reporting. Exception rates indicate exposure only where the supplied definition reflects risk. GENOME does not convert minutes into money or treat missing data as zero. Supply a complete, visible export of up to 500 rows and 80 columns.

**Review storage charges.** Choose one complete monthly CSV or TSV, open Ask with an empty question and expand **Review storage charges**. Select an export. Switch between department, project, application, service and resource. Select a subtotal to narrow the breakdown, then choose **Source rows** to open the original usage, rate, shared charge or bill. Use **Back one level** or **All charges** to return.

Example for a single storage resource

```csv
month,currency,resource,department,project,application,service,usage_gib,rate_per_gib,shared_cost,billed_total
2026-09,USD,bucket-a,Sales,CRM,Portal,Object,10,0.024,1.00,1.72
2026-09,USD,bucket-a,Engineering,API,Gateway,Object,20,0.024,1.00,1.72
```

Use one row per unique resource and ownership combination. Include every owner. Supply one month, one three-letter currency that uses cents, and period usage and rates in GiB with up to six decimal places. Enter nonnegative amounts. Repeat the resource’s full shared operating cost and optional billed total on its rows, to at most two decimal places. GENOME counts that pool once. Use a zero for no shared costs. Omit the entire billed_total column if you have no bill.

Direct charges round half up to cents per row. Shared costs follow each row’s proportion of resource usage. Remaining cents go to the largest fractional remainders, with ties settled by case-sensitive department, project, application and service in that order. The example allocates USD 0.57 to Sales and USD 1.15 to Engineering. Selecting a subset keeps these amounts fixed. Differences from the bill are checked separately per resource. This is a read-only allocation of supplied costs. It cannot confirm missing exports, omitted owners or the accuracy of provider rates. Use up to 500 rows and 80 columns in one fully readable file.

**Trace storage activity across vendors.** In Ask, open **Check service performance** and select **Trace across exports**. Pick up to 12 complete CSV or TSV files with up to 500 readings each. Use the same identity conventions and units across systems. Prepare non-overlapping detail counters for each observed path using these columns.

```csv
timestamp,window_seconds,vendor,source,node,network,protocol,client,user,application,project,dataset,service,operations,bytes,mean_latency_ms
```

Use the UTC start time in whole seconds (for example `2026-12-14T09:00:00Z`), a positive whole window length, completed operation counts above zero, whole bytes and arithmetic mean latency in milliseconds. Use a distinct source name per system. Never mix separate aggregate totals with detail rows, percentiles with means or cumulative counts with interval counts. GENOME rejects repeated paths in one interval. It cannot detect overlapping counters under different labels or recover identities absent from telemetry.

Choose a window and rank applications, users or other dimensions by operations, bytes or mean latency. Select a group to narrow the investigation and switch dimensions to trace the same activity from application to dataset, network and storage. Use **Inspect** to check individual cells. IOPS divides completed operations by the window length once. Latency is weighted by operations. Share is relative to the current selection. Missing sources are not treated as zero workload. This is an export review with no live polling.

**Investigate a slowdown.** In Ask, expand **Check service performance** and select a CSV or TSV with `timestamp,service,workload,iops,latency_ms`. For a file that also has service targets or before/after phases, choose **Investigate performance history**. Use UTC timestamps like `2026-11-10T09:05:00Z`. Include at least six regularly spaced readings for each service and workload. Keep metric definitions and units consistent. Include source, source_id, resource_id, cluster_id, array, host, server, tenant, sample_interval, cluster, node, application, dataset, protocol, client, region, vendor, statistic, window_seconds, block_size, read_pct, concurrency, site, volume, interface or user columns to separate distinct series. Split other differing dimensions before importing. Each series needs unique timestamps.

Add `configuration` for the effective version, `event` for a change recorded at that timestamp, and measured counters such as `network_ms,disk_busy_pct,cpu_pct,queue_depth,demand_iops,throughput_mbps` where available. Incoming requests (demand_iops) help distinguish a drop in demand from reduced completed work. Use a fully visible table with up to 500 observations and 80 columns.

Each reading after the first five is compared with the preceding five in time order. Inspect the latest readings or filter historical slowdowns and events. Compare concurrent workloads with the same service, timestamp and other recorded dimensions. Each keeps its own baseline. Open any contributing value to check it in the export. A change must reach 20% of the baseline median and exceed three median absolute deviations. A shift away from a flat zero baseline qualifies. Intervals outside one-third to three times the lower median baseline interval are skipped. A similar load needs three previous readings within 10% of current IOPS. These short windows flag leads for investigation. They cannot establish causation, normalize seasonality or prove an SLA breach.

**Check service performance.** Choose a CSV or TSV export, open Ask with a blank question and expand **Check service performance**. Select a file, filter by service and open a measurement or target to see the original value. Use `service,latency_ms,target_ms` for a threshold review. Each row is one observation. Blank targets are reported separately. Equal to the target counts as within it.

For a change comparison, use a table like this fictional example.

```csv
service,change_id,phase,workload,iops,latency_ms,target_ms
Orders,Upgrade,before,read,750,6,8
Orders,Upgrade,after,read,750,9,8
Orders,Upgrade,after,write,200,11,12
```

The read measurement is 3 ms slower and exceeds its target by 1 ms. The write observation has no matching baseline. Choose **Unmatched** to investigate. GENOME requires one before and one after row at identical IOPS for the same service, change and workload. Include `pair_id` to distinguish repeated trials. Add any of `application`, `dataset`, `protocol`, `client`, `region`, `node`, `vendor`, `statistic`, `window_seconds`, `block_size`, `read_pct` and `concurrency` to require those values to match too. Supply comparable measurements and consistent units. Optional `timestamp` labels readings. The supplied phase determines their order. Use up to 500 data rows and 80 columns per complete file. Numbers must be nonnegative with up to six decimal places. Percentages use the before latency and are unavailable for a zero baseline. These comparisons cannot establish causation or contractual violations.

**Check a project before moving it.** Select a project folder, open Ask with a blank question and choose **Check required files and local links**. You can also name the list in a question, such as “Which required files are missing in shipment.csv?” If another result appears, open **Check another calculation** and choose **Check project files**. Choose a CSV or TSV with one Required Path, Expected File or Relative Path column and optional Expected Bytes. Each row should name one required file relative to the list. To verify the data needed by a workflow, add optional columns as in this example.

```csv
required_path,required_columns,minimum_rows,required_keys
stock.tsv,sku|amount,2,
meta.json,,,owner|version
```

**Requirements not met** identifies a missing column, too few nonempty data rows, a malformed row width, or a JSON file without the required top-level keys. Separate exact field names with a vertical bar. CSV and TSV headers are trimmed and must be unique. Counts exclude headers. JSON keys are checked for presence only. A limited preview cannot establish missing fields. Use complete files of up to 131,072 text characters each, 8 million combined, and tables up to 3,000 data rows and 80 columns. After correcting the source, reselect the project and reopen the list. These checks cannot establish that the values are correct or that an application will run.

 You can also check simple inline local links in Markdown. Links may be optional. Remote links are never opened. Filter to **Not in selection** for declared bytes on missing paths, or **Byte count differs** to compare expected and observed bytes. Repeated list entries are excluded from totals. Open the source row to check the evidence. Choose **Ask about matching files** to investigate only the distinct files in the current filter. Masked lists are excluded. Paths are case-sensitive. An unmatched path means the file was absent from the selection. It may still exist elsewhere. Parent paths, ambiguous matches and partial reads require review. This checks up to 3,000 entries and one million preview characters per list. Matching names or byte counts do not verify file integrity.

**Calculate from text evidence.** Ask `How many files contain "Orchid" and "invoice"?` using double quotation marks around each term. Open **Check another calculation** and choose the option matching your intended filters. GENOME searches the available text for all quoted terms, then applies the displayed file filters and calculation. Sizes include the whole file. Open a matching passage to verify it. Use “of those” to continue. Unread text can contain more matches. This calculation supports up to three terms and eight million preview characters. Narrow the folder for larger searches.

**Check another calculation.** In personal Ask, choose **Choose a calculation** to see alternatives based on the current selection. When a question is unclear, these options can appear automatically. Check the folder, file types and thresholds before choosing. Only displayed filters apply. After calculating, ask “Of those, what is the average file size?” to use only the matches. After a two-group calculation, ask about “those files” and choose either group or **Both groups**. Shared files count once. **Edit question** keeps the comparison in view. **Return to original answer** restores the earlier context. If the files change, rerun the calculation before continuing. This works offline with up to 50,000 files.

**Optional on-device AI.** Where supported, choose **Interpret on this device**. This requires an already available English browser model and at most 50,000 files. The model receives the typed question and operation descriptions. No file list or contents are attached. Check the proposed selection, units and operation before choosing **Calculate**. GENOME calculates from the current selection. Choose **Inspect** to ask about a result group. Interpretations can miss a condition. Use the original answer or refine the question if the proposal is incomplete. This option does not request a model download or use a hosted fallback.

**Files with missing extensions.** “Not PDF” includes extensionless files. “Files with an extension other than PDF” requires an extension. You can also count files without an extension. A leading dot alone does not create an extension.

**Check the comparison.** For a percentage, inspect the matching files or the full comparison set. For a ranking, inspect the files considered. Choose Back to breakdown to return to your original selection. If two files match, ask “Of those, which is smaller and by how much?” File sizes are logical bytes.

**Combine file calculations.** In My workspace, ask “How many files are not TXT?” or “What percentage of all bytes belongs to TXT files?” File counts and byte shares use different denominators. “Which file comes second by size?” ranks from largest and includes all ties at that position. To estimate a change, ask “How big would my collection be without the biggest file?” Inspect the excluded files and the remaining files separately. GENOME asks you to resolve a tie at an exclusion boundary. These estimates use logical sizes and leave files unchanged.

**Measure file relationships.** After discovery finishes, try “How much storage do referenced PDF files use?”, “Which is the largest file mentioned by at least 2 other documents?” or “Count files that mention other files by folder”. Open the evidence to check the original passage and the file it names. Repeated mentions from one file count once per target. Follow-ups use the files measured, excluding files shown solely as evidence. Ambiguous names, unread content and references outside the selection cannot establish a match. A mention alone does not prove a dependency.

**Ask about file sizes.** Try “Which of my PDFs uses the least storage?” or “What weighs the most?” Ask compares logical file sizes within your selection. You can narrow the question with `in folder "Finance"`. Combine filters and calculations with “How many CSV files in folder "Finance" over 0.5 MB and what percentage of storage do they use?” Replace Finance with your folder name. The share uses the whole folder as its denominator. Try “If we deleted PDF files in folder "Finance" over 0.5 MB what would remain?” to compare the matching files with the rest of that folder. This calculation leaves files unchanged and cannot establish physical savings. Ask “Which of the remaining files is largest?” or “What is the total size of the removed files?” to check either group in the estimate. After a filtered calculation, try “by folder” to break down the matching files. A grouped storage share uses the matching set as its denominator.

**Follow a storage question.** In My workspace, try “Show the two largest files and their total size.” Ask includes ties at the cutoff. Open History to compare file counts and logical size by last modified month. These dates do not establish historical storage growth. On demo Home, compare growth across two intervals and open a source for its readings.

**Ask about a folder.** Open or filter a folder in Explorer or Data Atlas, then select **Ask about** with the file count. This includes matches in subfolders, even on later pages. Follow-up questions stay within those files. Use **Back to Explorer** or **Back to Data Atlas** to return to the original view. Use **Switch to all files** to broaden the search. Looking at other folders leaves an unchanged selection’s investigation and link check running.

**Narrow a result.** In Ask, try “Files modified between 2024-01-01 and 2024-12-31 and between 5 MB and 1 GiB”. Or open **Filter these results by date or size** on an answer to choose both bounds. Each limit includes the value you enter. MB uses decimal units and MiB uses binary units.

**Explore an answer.** Choose **Investigate result files** beneath a supported Ask answer to open its files together in Explorer, including results on later pages. Check the selection, trace references, explore AI uses or ask a follow-up. If a different investigation is open, choose whether to replace its selection.

### Combine search terms

**Count mentions.** Ask `How many times does “renewal” appear?` or `Which of these files mention “renewal” most often?`. After a single quoted text search, choose **Count mentions in text**. Select **Inspect** to open the highlighted passage. Only checked text counts. Filenames are excluded, case is ignored and overlapping occurrences count separately. A preview can omit content. The count stops at 10,000 per file or 60,000 additional hits across the selection. If a limit is reached, GENOME reports lower bounds and keeps checking other files for a first hit.

**Search within results.** Ask `Which documents mention both “contract” and “notice”?` Then ask `Which of those also mention “renewal”?` to narrow the matching files. Use `either “contract” or “notice”` to accept either term. “Mention” and “contain” check readable text. Plain `Find “contract” or “notice”` also checks paths. Open a text match to verify the original words.

**Combine required terms and alternatives.** Ask `Which files mention “contract” and (“renewal” or “extension”)?` or `Find (“contract” or “agreement”) and (“renewal” or “extension”) in these files`. Each condition must match within the same file, even if the phrases appear in separate passages. Use two or three groups, up to six distinct quoted phrases, with parentheses around alternatives. Counts use available text only. Open the matching phrases to verify the wording.

**Search a list of phrases.** Try `Which files mention “contract”, “renewal” and “notice”?` for all three, or `Find “contract”, “renewal”, or “notice” in these files` to narrow the previous results to any match. Use up to six phrases. If no file matches all the phrases, choose **Explore two phrases instead** when available. It starts a separate search in files containing both phrases in their text. Choose **Back to original search** to restore the previous question and file selection.

**Check near matches.** Try `Find ("renewal" or "extension") and "notice"`. Files meeting every condition stay in the results. Expand near matches to review files one condition short and open their original passages. An unseen phrase may still occur outside the searched preview.

**Find deadlines in documents about a subject.** Try **Which files mention “renewal” and have deadlines before 2028-01-01?** In a text search, choose **Check deadlines alongside mentions** when all your matches are in the text. Open **Mention** and **Deadline** to check the original passages separately. They can be on different pages or rows. If you include locations in your desktop handoff, the note identifies both sources for each result on the current page without quoting their contents. A shared file alone does not prove the deadline applies to the subject. For a narrower check, ask **Deadlines near “renewal” before 2028-01-01**.

Quoted searches in personal Ask match equivalent Unicode spellings, including accents stored separately from their letters. Open a match to see the original text. Accents still matter.

In **Ask GENOME**, try `Find "renewal" and "budget"`. When a file or folder name contributes to the answer, filter by where the phrases were found. A path match alone does not establish what the document says. Open each highlighted passage to verify it.

### Find terms in the same row, page or slide

**Find terms on one page or slide.** Try `Find "invoice" and "overdue" on the same page` for PDFs or `Find "launch" and "risk" on the same slide` for PowerPoint. When a multi-phrase search returns indexed PDFs or presentations, use **Check for all phrases** to narrow those results. Add `in those files` to narrow a previous result. Use **Next page** or **Next slide** to visit the other matching locations in a file. Open each quoted term to check the original location. Repeated mentions on one page or slide count once for that location. Only visible extracted text with a recorded location is searched. Different slide objects can match separately.

Try `Find "renewal" and "pending" in the same row` on an XLSX, CSV or TSV file. Compare up to five matching rows at once. Choose a row to make it the current match, or select a highlighted value in any visible row to open the original location. **Next row** steps through matches. **Later matches** jumps to the next group. Sharing a row is a clue, not proof of a business relationship.

- For Excel, both values must appear in the same worksheet row. Formula cells, clipped values and hidden worksheets are excluded.
- For comma- or tab-separated files, GENOME checks the original text of complete records in the preview, up to 501 rows and 80 columns. The first row counts as row 1, including a header if present. Line breaks inside a quoted cell stay in that row. Cells beginning with an equals sign are skipped. Malformed or over-wide records stop the scan. A partial preview can miss later matches.

**Ask about the same record.** Try “Which rows contain both «Project North» and «Hold»?” or “Which pages mention «contract» and «renewal»?” Select a matching value to inspect its source. CSV and TSV row matching recognizes quoted text inside cells and preserves the original export spelling in evidence.

**Narrow matching locations.** After a same-row, same-page or same-slide question, add a phrase under **Also in the same** or ask “Which of those rows also mention «Renewal»?” GENOME keeps the original terms and limits the search to matching files. Up to six phrases fit in one 200-character question.

**Find a phrase in context.** In My workspace, ask “Which rows contain ‘East’?” or “Which pages mention ‘Maple’?” Move between matching rows, PDF pages or PowerPoint slides and open the original passage. Only indexed text with a recorded location is searched.

**Navigate longer results.** For more than five matches in one file, enter a match number and press Enter or Go. This selects a result in order. Its citation shows the actual row, page or slide.

**Exact filters.** “Which rows contain ‘Paid’?” also finds “Unpaid”. Choose Filter by exact value, or ask “Total Amount for those rows where Status is Paid”. The full cell must match, including capitalization and spaces. Results show how many rows qualified.

**Calculate matching rows.** Ask “Which rows contain ‘Overdue’?” then “Total Amount by Owner for those rows”. Or select a column and operation below the answer. Each complete CSV, TSV or eligible Excel sheet is calculated separately, using only matching data rows. Open a group to inspect its original values. Phrase matches can occur in any visible cell.

### Search JSON and JSON Lines

**Check JSON Lines exports.** Select a `.jsonl` or `.ndjson` file and ask “Which records contain «renewal» and «pending»?” Ask checks original text, including keys, within one complete JSON object per line. Select a hit to open the evidence. Each preview covers up to 501 physical lines. Skipped or truncated records can hide other matches.

**Find matching API records.** Select a JSON export and ask “Which records contain «renewal» and «pending»?” Open **Original record** for the surrounding text or select a highlighted value to open its source. GENOME checks the first 501 entries of a complete JSON array, or a single list named items, records, results, rows, value, data, contents, objects or blobs at the top level. Positions start at 1. A record includes its keys and nested text. Matches in different child objects do not establish a relationship between those children.

## Trace a decision

For example, try “Who approved the Maple budget?” with your own project name. Select a matching passage to open its source and check who actually gave approval.

**Compare reported answers.** Try “Who approved the Maple budget?” or “When was the Maple budget approved?” using the exact subject in your documents. Ask recognizes direct statements and dates written as YYYY-MM-DD. Open each reported value to check its source. Other phrasing can be missed, and multiple answers may be valid.

**Follow a decision across files.** Ask “Who approved the Maple budget and when?” or “What happened to the Maple budget?” Use the subject as written in your files. After a reported name, try “When?” or “Show the timeline.” Dates and names are kept together only when stated in the same passage. Open each entry to verify the source. This view can miss other wording and date formats.

**Trace decisions across documents.** Ask “Who reviewed and approved the Maple budget, and when?” to see the two actions separately, with a passage for each. Ask recognizes explicit statements with ISO dates or English month names. It flags missing actions when only one is found. The timeline does not establish that both actions were taken by the same person.

**Compare decision dates.** Ask “How many days from review to approval for the Maple budget?” or follow a two-action timeline with “How long did that take?” Open either date to read the original statement. Ask compares reported calendar dates and flags reversed, missing or conflicting dates. For a disputed approval, ask “Who approved Project Maple?” with your own project name. Open the reported action and the denial to compare the original wording. If a name or date is missing, Ask flags a possible conflict because the accounts could describe different events.

**Compare conflicting accounts.** Ask shares its decision search across readable files. When more than 120 passages match, it groups repeated statements and prioritizes distinct accounts. Open a dated statement to check its wording. Ask flags revised entries and ambiguous numeric dates. A timestamp on a log entry alone cannot establish when the event happened. For elapsed time, select complete, readable records with explicit event dates. If too many different accounts remain, narrow the selection.

**Review a corrected decision.** Ask “How many days from review to approval for Project Maple?” using your project name. For direct English statements with explicit labels such as “Correction:” or “Retraction:”, Ask shows the original passages and withholds the interval for review. Drafts and proposals cannot establish an approval. Check the wording and authority of the sources before deciding which date applies.

**Decision timelines.** Ask keeps reported dates beside unrelated questions. If the passages give competing approval dates, review the cited sentences before choosing an interval.

### Trace a ticket

**What happened to a ticket?** In Ask GENOME, enter a supported ticket number, for example `OPS-721` or `INC001932`. Try `What happened to OPS-721?`, then `Is it blocked?` or `When was it approved?`. GENOME looks for the uppercase ID in the current files. For an exact text search instead, use double quotes.

You can also expand a ticket in **Related work to check** and choose **Check ticket updates**. Ask uses just the displayed files. **Open passage** goes to the exact mention. Expand the filename for its path.

The date beside a passage is a date in the text. It may describe a plan or a different event. GENOME flags direct approval and rejection wording associated with the same date for review. It cannot establish an official decision from those reports. Passages without a single clear date stay visible. The check reads previews, with up to 4 million characters divided across the files, at most 200,000 per file, up to 80 candidate matches per file and 400 passages overall. Narrow the selection to check more of a large file.

### Find related work in project notes

**Find related work across notes.** In Explorer, select at least two files and choose **Investigate selection**. Look for **Related work to check** in the projects section. For example, one note could say “Initiative: Harbor Renewal” and another “Harbor Renewal rollout”. A recurring ticket such as `OPS-721` can also bring the notes together. You don’t need a “Project” heading.

Open a group to compare the original passages. **Open passage** highlights the exact mention. The timeline includes dates from the listed files, including dates that may concern other work. A repeated name or ticket suggests a connection. Check the wording and dates before inferring a decision or current status.

The check uses selected previews, keeps the first mention of each label per file and skips repeat copies. It compares case-sensitive names and IDs, with up to 100 different mentions per preview and up to 10 groups of 10 files shown. Other references may exist.

## Compare business records

Ask can interpret small spelling mistakes in supported billing and work questions. Review the interpretation alongside the answer. When comparing object inventories, check the shared paths and paths listed only once. Matching sizes alone cannot establish identical content.

In your workspace, select complete invoice CSV or TSV exports and ask **Which invoices are overdue?** If another export marks the same ID paid, open that status and confirm the invoice identity before following up. Repeated IDs are excluded from totals.

Ask **Which records are missing?** to find IDs absent from one or more complete CSV or TSV tables. For three to twelve comparable exports, choose **Reconcile records** and select a field under **Largest disagreements**. Check the source rows before deciding which record to trust. Gaps use the highest and lowest observed values in the same unit, without treating missing entries as zeros.

### Calculate totals from spreadsheets

**Ask about table values.** Try `Sum Revenue by Region where Status is Paid` or `What is the average of "Unit Price" by Category?`. Use quotes around multiword headers or values. Filters match cell text exactly. Expand a group and choose a row to open the source value. Sum, minimum, maximum and average run separately on up to eight complete CSV or TSV files with headers, up to 500 data rows and 80 columns each. Use plain decimals in consistent units.

**Excel calculations.** Ask can also calculate each eligible XLSX worksheet separately. Use one rectangular table per sheet starting at A1 with headers in row 1. Open a result to inspect its original cell address. Calculations use stored values without Excel formatting, across at most eight input files. Unresolved, clipped or incomplete workbooks and sheets with formulas, hidden data or merged cells require a complete plain-value export. Existing browser preview limits still apply.

### Install a customer metadata plugin

In **My workspace → Ask GENOME → Analyze a table**, open one complete table and expand **Customer metadata plugin**. Use **Load example** to start with the first column, edit the JSON or choose a UTF-8 plugin file. Choose **Install plugin** and review the exact input columns, output fields and rules. The plugin runs locally against **every row in the open table**, including rows outside a calculator filter. To use a smaller scope, open a separate authorized export.

Select **Run on all rows** (the button includes the count). Filter by class and open a source row to check its original cells. A row can have several labels or none. **Download plugin JSON** saves the definition for another compatible table. **Download all results as JSONL** exports every result, even when the display is filtered. Treat downloaded records and any identifying fields as sensitive. **Edit rules** discards computed results. **Remove plugin** clears this panel. Closing the table also removes the installation. No executable plugins, automatic uploads, direct writes or background access are enabled.

#### Authoring kit

The following JavaScript SDK builds a portable JSON definition and checks the shape of a returned file. Run it in your own development tools. Only the JSON definition goes into GENOME. No JavaScript is accepted in the plugin editor.

```js
// GENOME metadata plugin SDK v1. Local JavaScript, no dependencies.
function metadataKit(name,version){
  const fields=[], rules=[];
  return {
    field(key,column,options={}){
      fields.push({...options,key,column});
      return this;
    },
    classify(label,...conditions){
      rules.push({label,all:conditions.map(([field,op,value])=>
        value===undefined?{field,op}:{field,op,value})});
      return this;
    },
    definition(){
      return JSON.stringify({genome:1,name,version,fields,rules},null,2);
    },
    read(jsonl,expectedCount){
      const rows=jsonl.trim().split('\n').map(line=>JSON.parse(line));
      const seen=new Set();
      if(rows.length!==expectedCount||rows.some(r=>{
        if(r.plugin!==name||r.version!==version||!Number.isSafeInteger(r.row)||
           r.row<1||seen.has(r.row)||!Array.isArray(r.labels)||
           r.labels.some(label=>!rules.some(rule=>rule.label===label))||
           !r.metadata||Array.isArray(r.metadata)||
           Object.keys(r.metadata).length!==fields.length||
           fields.some(f=>typeof r.metadata[f.key]!=='string'))return true;
        seen.add(r.row);
        return false;
      }))throw Error('Check the plugin version, fields, labels and row count.');
      return rows;
    }
  };
}
```

For example, use these headers and data in a CSV.

```csv
Tracking reference,Days late
Central/45,3
Pier/66,4
```

```js
const kit=metadataKit('Delivery checks','1.0.0')
  .field('site','Tracking reference',{split:'/',part:1,required:true})
  .field('late','Days late',{trim:true,required:true})
  .classify('Call site',['late','gt','3']);
const pluginText=kit.definition();
```

Paste the value of `pluginText` into the editor. The second record receives **Call site**. After downloading the results, pass the file text to `kit.read(jsonl,2)`. To list the sites needing review, use `kit.read(jsonl,2).filter(r=>r.labels.includes('Call site')).map(r=>r.metadata.site)`. This yields `["Pier"]`. Each line contains the plugin name, version, original row number, projected metadata strings and matching labels. The SDK checks structure. Verify the source and the rules before acting on results.

- Use a new three-part version when changing rules. Definitions use `genome: 1`, a name of up to 80 characters and a maximum of 32 KiB. Up to 16 named fields and 24 independent rules are supported. Field keys start with an ASCII letter and contain letters, digits or underscores, up to 48 characters. Use unique keys and labels.
- Column names must match the table exactly. Use `split` with a literal separator and a one-based `part` from 1 to 64 to extract a segment. Optional `trim` removes outer spaces after extraction. Set `required` to reject empty results. A missing part in a nonempty cell stops the entire run. Fix the source or rule before retrying.
- All conditions in a rule must hold, with up to eight per rule. Compare case-sensitive text with `eq`, `neq`, `starts` or `contains`. Use `empty` and `present` without a value. Numeric operators `gt`, `gte`, `lt` and `lte` compare plain decimal strings exactly, up to 64 digits on either side of the point. Empty numbers never match an ordered comparison. Invalid numbers stop the run.
- The single-table limits apply. Input cells are limited to 8,192 characters, extracted fields to 2,048 and the entire JSONL result to one million characters. GENOME withholds incomplete exports. Reduce fields or split the source into smaller complete tables if needed.

### Explain why a total changed

**Compare two totals.** Choose a complete CSV, TSV or XLSX file, then open **Ask GENOME**. For one eligible table, expand **Compare table totals**. Choose a numeric column to sum, a column with two values to compare and an optional breakdown. The suggested comparison uses recognizable period and measure columns when available. Check the selections before choosing **Compare**.

You can also type `Compare "Net sales" by Region where Quarter is Q1 vs Q2` or `How did Revenue change from 2025 to 2026 in Year by Department?` Replace these names with your columns. Column names ignore case. Filter values match exactly. For several files or sheets, type the question to calculate each table separately. The picker is available for a single eligible table with up to 60 distinct comparison values per eligible dimension.

Keep asking about the same selection. After comparing Q1 to Q2, try `and Q3?` to compare Q2 to Q3, `reverse that` to swap sides, or `break it down by "Sales team"` to change the grouping. Use `show totals only` to remove the breakdown.

**Compare matching IDs** opens a separate view when the table has one recognized ID column with complete, unique values on each side. Select **Group label changed** or ask `Which IDs changed groups?` to see records whose group labels differ. Use the Show button to reveal a record’s ID in this tab. Select a value to open the original cell. A label change does not establish a real transfer. Entries on one side contribute their listed amount on the second side or its negative on the first. Look for coverage differences before interpreting them as gains or losses.

The chart ranks groups by their absolute contribution to the difference. A dash means that side has no matching rows. An entry on just one side may reflect reporting coverage. Expand a group to see its original rows and open a value. When one recognized ID column is complete and unique on each side, **Match** opens the row with the same exact identifier. Matching IDs alone do not prove that the underlying entities are identical.

Use additive amounts in consistent units. GENOME rejects incompatible recognized unit labels and shows percentage change only for a positive starting total. Check the source for undeclared units, omitted rows and differences in reporting periods. Results describe the selected records and do not establish causation. Calculation limits are eight input files and 500 data rows by 80 columns per table. Workbook comparisons use complete visible stored values and skip sheets with formulas or unavailable cells.

## Storage and folders

When comparing two object listings, open a change with more than six paths and filter by key or bucket. For example, `north -archive` keeps paths containing “north” and excludes “archive”. Open the original record on either side to verify the change.

In the demo, choose **Drivers** under **Storage over time** to see which groups grew or shrank. Select a row to inspect the change. Percentages use total increases before decreases are deducted.

In **Decision checks**, inspect any suggested destination where at least half the referrals were wrong. Open the destination to compare individual predictions with original and verified routes. A wrong suggestion can repeat a staff mistake without counting as a newly introduced error. An affected destination blocks a pilot recommendation until retesting.

After testing imported tickets, **Results by verified queue** compares Replay and staff on the same routed tickets. Select a queue to see its cases. Deferred tickets stay separate. Replay checks for repeated subjects even when replies and forwards add common mail prefixes. Review the original cases before drawing conclusions about future performance. Open the queue coverage details to see training, test and scored counts along with reasons for exclusions. **What do the ranges mean?** compares tickets where just one route was correct. This paired test assumes independent tickets and does not predict savings.

**Review policy history.** Investigate one complete, unrestricted CSV or TSV (up to 1,000 records and 128 KiB) with Policy ID, Subject, Action, Scope, Effect (allow or deny), Status, Approved At and Effective From. Optional columns are Effective To (exclusive) and Supersedes (earlier IDs separated by semicolons). Use YYYY-MM-DD dates. Choose **Investigations → Review policy history** and run the review for a date. Only approved rules in effect count. Replacements must match the exact subject, action and scope. Open a record number to inspect the source. This review cannot authorize access.

**Test a migration delay.** In an investigation, check a destination and plan the copy order with a per-window capacity. Open **What if a file is not ready in time?** and select a later window. Test several delays together, inspect which files shift and clear the preview. Cycles stay together, held groups remain excluded and earlier empty windows can be skipped. This capacity simulation does not modify the plan, copy files or replace destination verification.

**Explain project growth.** Select two to twelve complete storage exports with Path, Bytes and a shared business column such as Project, Team or Owner. Choose **Investigations → Explain storage growth**, check the export order, then select **All reported paths**. Choose a group and a reason to inspect the contributing records. Matching reported SHA-256 or SHA-512 values and size can connect different paths in the first and last exports. These clues do not establish a physical move or savings. A changed label can redistribute bytes without increasing the overall total.

**Check a storage export before importing.** In **Connections**, choose the inventory option and select a CSV or TSV. Review suggested columns, exact logical bytes and excluded records before applying the mapping. Open a reason to see the original path, size and record number (header is record 1). Map the source column when identical paths belong to different systems. Confirm whole logical bytes yourself. Format hints do not verify contents or convert units.

**Review linked files together.** In Explorer, select a subset of loaded documents, investigate the selection and choose **Check links to other loaded files**. When a chain of references crosses the selection and leads back, expand the group and choose **Show mention** to inspect each citation. These links are reasons to review files together. They do not establish operational dependencies.

**Check a migration.** Select two complete reports, such as CSV or TSV inventories with Path and Bytes or imported object listings. For a Windows drive or share export, enable **Windows paths** on that report to treat backslashes as separators. Enter the source and destination prefixes including the trailing separator. Case and original records are preserved. Leave this option off for literal backslashes. Imported cloud keys always retain their exact spelling. Review possible name collisions even if sizes match. Source bytes to review count each affected source record once and exclude destination-only records. In **Investigations → Check a destination report**, verify the source and destination order and choose **Compare inventories**. Include SHA-256 or SHA-512 columns to find possible moves. A unique match requires the same size and an agreeing reported checksum with no conflicting checksum. Open the destination record to inspect it. Ambiguous copies and possible case or Unicode conflicts have separate filters. Different paths remain unresolved. GENOME compares reports without reading the underlying files or moving data. Use **Review exceptions by folder** to rank immediate folders by affected logical source bytes and open the original records. Destination-only rows add no source bytes. Choose a report-wide filter to leave the folder.

**Check storage forecasts against reality.** Select four to twelve complete inventories with Path and Bytes. Open **Investigations → Plan storage capacity**. Order the exports, enter dates and a logical limit, and confirm matching coverage. The estimate compares full-history and latest-interval growth against each later snapshot starting with the fourth. Expand the comparison to inspect errors and open the paths behind each interval. Past performance does not guarantee future capacity.

**Find unusually long handoffs.** In My workspace, select a CSV or TSV with Case ID, Stage, Team and Timestamp (ISO dates or timestamps with seconds and a known time zone offset). In AI Studio, look for **Check delays**. GENOME highlights up to three routes per file with at least three cases and a median gap at least twice the overall median between adjacent events. Open either event to review the original record. These gaps include scheduled holds and weekends. They do not measure labor or savings.

**Check whether results hold up.** Under **Did accuracy hold up?**, select either period to inspect the original test tickets. Equal routing timestamps stay together. When both periods have answers in the same queues, the bars use the same mix of those queues. Markers show actual accuracy among answered tickets. Check deferrals and sample sizes before drawing conclusions.

**Test adoption levels.** Enter your costs and review time, then choose **Calculate**. Compare first-year net value and payback if 25%, 50%, 75% or 100% of eligible tickets use the model. These scenarios keep costs fixed and assume the same case mix. Unanswered tickets stay manual. Payback is withheld if new errors exceed corrections.

Replay withholds a pilot recommendation when a queue lacks training examples, independent tests or model answers, or when its new errors outnumber corrections. Select the test count for its cases or a training-only count for an original verification record.

In **AI Pilot Lab**, expand **Compare new errors and review workload** to open the tickets behind each leading queue.

In AI Studio, compare each opportunity’s suggested next step. After testing tickets, open **What if a person reviewed one destination?** to compare original human routes with the AI predictions for that queue. Inspect the input and outcome for each case. These retrospective comparisons need fresh validation. Queue results show 95% Wilson intervals for new errors among routed tickets. Enter your budget to see how sending each predicted queue back to people changes first-year net value. Select a queue to inspect its tickets. Each comparison keeps setup costs and monthly fees unchanged and assumes the original handling time for those tickets.

Enter all three keyword rule costs to compare it with AI and the original decisions. A deferred ticket keeps its original route. When the more accurate option has a lower first-year net estimate, GENOME shows the minimum cost per avoided error that would put it ahead. This assumes the observed error-rate difference persists at your volume and every error has the same cost. Inspect the differing tickets before relying on that assumption.

Ask **Which folders use the most space?** or filter by size and modification date. Select a folder in the breakdown to investigate its matching files. The figures count each file location once, excluding nested folders from their parents. They do not estimate disk space you can reclaim.

In your **Storage explorer**, choose a chart segment to see its files highlighted across charts. Switch to folders or file counts without losing the selection. **Show files** opens the matching list, **Ask about selection** scopes a question to those files, and **Filter dashboard** recalculates the charts for that group alone. In **Folders**, choose **Open folder** and then **Browse files** to open that same folder in Explorer. Switching chart types keeps your folder in view.

**Explore a group.** In **Storage explorer**, choose **Data size** to see which groups occupy the most space or **File count** to see which contain the most files. Select a colored cell where a row meets a size range. Open a file by its path, or choose **Filter dashboard** to recalculate the charts for that subset. The filter appears when a group narrows the current view. **Ask about this group** opens a blank question for the selected files. When available, choose a finding such as **File-to-file links** or **Files with possible deadlines** to see the passages. **Back to dashboard** restores the chart and file page. Use the trail above the charts to go back. **Browse files** opens Explorer.

**Compare chart selections.** Choose a chart segment, then **Compare with another group**. Select a second segment, even on a different chart. Switch between types and folders to compare across dimensions. Select **Only A**, **In both**, **Only B** or **Combined once** to inspect exact files and ask about that subset. The overlap counts the same selected items. Matching contents compares distinct files outside that overlap. Neither figure establishes physical savings. When a file only in A mentions a file only in B or vice versa, **View evidence** opens a list of confirmed references from checked previews. Choose a pair to open the citing passage. Missing links can reflect limited text coverage. You can visit the demo or downloads and return to the same comparison in this tab. Changing the file collection, reloading or filtering to a new scope ends the comparison.

Select a chart group and choose **Investigate files** to open it in the selection tray. If the tray contains other files, GENOME asks before combining the groups. In the investigation, choose **Trace relocation impact across loaded files** → **Preview a folder move**. Enter a destination and choose **Preview changes**, then **Compare moving linked files together**. Inspect the extra files, their logical size and the passages behind each changed outcome. This read-only simulation checks explicit relative paths in the workspace scan. It cannot establish application behavior or access rights.

**Find files that need review.** In **Storage explorer**, choose **Review findings**. Compare folders, file types or modification years by file count or logical size. Select a cell to see its files. Open a possible deadline or sensitive match to see the supporting text, or choose **Ask about selection**. A file can appear in several columns. Copies and links are counted within the dashboard’s current scope. Choose **Compare with another group** and then **Compare with the remaining files** to check for references and matching copies outside the selected group. Missing matches do not rule out risks in unread text.

**Check older files.** In **Storage explorer**, choose **Modified** and switch between **Data size** and **File count**. Select a year to see the files and their UTC modification dates. Older years may be grouped together. Unknown dates stay separate. Modification dates cannot establish last use or whether a file can be deleted.

**Follow storage into subfolders.** Choose **Folders** to start at the deepest folder shared by the selected files. **Inside each folder** shows the largest branches, including files nested inside them. Percentages use the entire current selection. Bar lengths compare folders to the largest one. Select a segment, choose **Open folder**, then use the trail to return. Files directly inside a folder are counted separately from subfolders.

### Read a storage report

Open a standard Path and Bytes inventory to review repeated paths, missing sizes and names that may collide on a case-insensitive destination. Choose a record to check the original fields. Custom column mappings and object JSON use their own readers.

**Match existing storage reports.** In Connections, choose **Inventory and metadata** or your storage provider. Under **Use an existing storage report**, open a UTF-8 CSV or TSV (128 KiB, 1,500 data rows, 32 columns, 1,024 characters per field). Check the full path and whole logical byte columns. Include a namespace for repeated paths across shares. For mixed rows, select the entry type so folder totals and unrecognized entries are excluded. Confirm and choose **Apply mapping**. Inspect **Columns used** and **Excluded rows** in the original file. The choices stay in this tab. This reads a report, without connecting to the source.

**Review access and ownership.** Select one storage report in Explorer. If it has a Last Access or atime column, choose a cutoff and **Review access**. With an Owner column, try `Storage by owner last accessed before 2025-01-01 under "Finance/" in bucket "Ops"`. Select an owner to inspect files or drill into folders. Dates use YYYY-MM-DD or ISO timestamps with explicit time zones converted to UTC. Blank, invalid and future dates are separate. Reported ownership and access may be incomplete. This does not determine what can safely be deleted.

**Compare modification periods inside a report.** In Explorer select a complete CSV or TSV inventory with Path, Bytes and a single Last Modified or mtime column. Ask `Compare files modified in Q1 2024 vs Q2 2024 by folder`. Use YYYY-MM-DD or ISO timestamps with a time zone. GENOME compares calendar days in UTC. Open **Supporting records** and expand a group to inspect each original record. Missing or ambiguous dates stop the comparison. Access dates and the date of the export are never substituted.

**Analyze an inventory by size and file type.** Select one recognized listing in Explorer and investigate it. Choose **Storage by file type** or ask `Storage by file type over 1 GiB under "Finance/" in bucket "Ops"`. Select a filename ending, then **Break down by folder** or open a record. Use **at least** or **at most** to include an exact boundary. Use GB for decimal or GiB for binary gigabytes. Limits apply to individual records before summing logical bytes. Folder prefixes and bucket names are exact and case-sensitive. Filename endings are grouped without regard to case. These groups do not establish file contents or recoverable storage.

**Find storage concentrations.** Select one complete storage export in Explorer, investigate the selection and choose **Largest files in export**. When two categories vary, open the heatmap and choose a cell to inspect its records. Compare owners, tiers, buckets, folders or file types when present. Totals use reported logical bytes and exclude rejected records. They do not measure reclaimable space.

**Ask a follow-up about a storage report.** Select one inventory in Explorer and ask for the largest folders. Open a folder in the results, then ask “Of these, which files are over 1 GiB?” Choose **By file type** or **By owner** (when available) to regroup just those records. **Back** restores the previous answer. Follow-ups use the full matching selection across pages. A new standalone question starts from the report again.

In an investigation of one inventory, ask `Storage by file type owned by "Finance" in tier "Cold"` or `Of these, show files over 1 GiB under "Reports/"`. Use exact values from the report. Owner and tier filters require explicit columns or storage class metadata. Use **Check destination names** to plan a move for just the matches.

**Compare logical and allocated size.** Select a complete CSV or TSV listing with Path, Bytes and a separate Allocated Bytes or Physical Bytes column. Choose **Compare allocation** or ask “Compare logical and allocated bytes”. The two totals use only rows with both measurements. Open a group to inspect the files and source rows. Reported allocations can overlap for shared blocks or hard links. The difference is not a reclaimable-space estimate.

**Review changes in reported owners.** Select two complete CSV or TSV storage reports with Path, Bytes and Owner in Explorer. Investigate the selection and choose **Compare owners**. Check A and B, then open a category to inspect both original records. In Ask selection, try “Which files lost their owner label under "Finance/"?” GENOME compares exact owner text for the same bucket and path. A missing field, an absent record and a changed label are separate findings. These reports cannot confirm a permissions change.

### Compare storage tiers

**Explore storage tiers.** In Explorer, select an inventory with a Storage Class, Storage Tier or Access Tier column, or import an S3, Google Cloud Storage or Azure listing with class or tier labels via Connections. Choose **Storage by tier**. Open a tier to inspect its folders and original records. Missing labels stay separate. Reported placement alone cannot establish access frequency, billing or savings.

**Compare placement across reports.** Select two inventories with storage classes and ask “Which files changed storage tier?” Choose a class transition and inspect the matching rows in A and B. Paths are matched exactly within the same bucket. A change of label does not prove a migration or that the file contents match.

Choose any nonzero category in **Compare storage tiers** to inspect the paths behind its count. Ask “Which files lack a storage tier?” to see paths present in both reports with a missing label in either one. Check **Only in A** and **Only in B** separately for unmatched paths. Open A or B for the original report row.

### Estimate future capacity

### Work through AI Studio

**Start with the [guided demo](https://este729z.github.io/genome-early-access/#ai).** Follow **Support answer assistant**. In **AI Readiness**, open the review record. The fictional team may evaluate internal retrieval on 8,400 cleared cases. Another 1,600 need review. This permission does not cover model training.

In [AI Pilot Lab](https://este729z.github.io/genome-early-access/#ai-2), choose **Run historical Replay**. Select a ticket to compare its intake, prediction and recorded outcome. The local classifier learns from 12 fictional tickets, answers six of eight later tickets correctly and leaves two to a person. This small routing test cannot establish how an assistant would answer questions on the cleared cases. In **AI Business Case**, check which figures are measured and which remain unknown. In **AI Deployment**, **Download blueprint (JSON)** records the remaining checks even when approval is blocked.

**Use your own history.** In [My workspace](https://este729z.github.io/genome-early-access/#mine), select only the authorized, de-identified intake and outcome exports in **Explorer** and choose **Explore AI uses**. Practice tickets are available only with no personal files loaded. The demo and personal workspace use separate evidence.

1. **AI Opportunities** — Choose the routing proposal and open a cited row. Check that the original subject was available when staff made the decision. For paired intake and outcome exports, review the resources for both the classifier and keyword rule. Estimate setup and monthly operating costs for each, include staff review time and price newly introduced mistakes. Wait for the historical test before comparing returns with current staff routing.
2. **AI Readiness** — Review missing evidence and file restrictions. Screening grants no permission to use the records. If only screening is available after curating files, clear your picks and choose **All AI uses**.
3. **AI Pilot Lab** — Choose **Review test** for the matching exports. Check the filenames and confirm the source conditions only if you can verify them, including independent review. Choose **Test against my historical data**. AI Replay trains locally on earlier verified examples and tests later cases separately. Search by ticket ID and open the intake and outcome evidence. Count manual deferrals separately from correct predictions.
4. **AI Business Case** — Enter comparable monthly volume, hourly labor cost, setup, monthly operations and review minutes. If the classifier introduced errors, include the expected cost per new error. Choose **Calculate**. Changing an input requires a fresh calculation. The estimate values staff time and cannot guarantee savings.
5. **AI Deployment** — For a supported routing or rolling forecast test with a current calculation, choose **Export review plan (JSON)**. The plan records counts, assumptions, a decision and follow-up steps. Forecast value covers only the tested periods. Other historical tests do not produce this export.

The browser does not connect to a live queue, route tickets, place orders or grant deployment approval. Withdrawing ticket confirmation or removing a required source invalidates the current ticket plan. Previously downloaded copies remain on your device. Protect them and discard stale copies.

### AI Adoption from your own records

**Could a rule do this job?** In Explorer, select a de-identified CSV or TSV and choose **Explore AI uses**. For an unfamiliar export with one clear free-text field and one recurring label field, look for **Suggest … from …**. GENOME compares the most common label, a keyword rule and a local classifier on separate rows. It can learn combinations of conditions with a small decision tree. A narrow lead is not enough. GENOME checks gains and losses on the same records with a paired test across three comparisons per table. If every note already states its single-word label, look for a consistency check instead. This provides no evidence of predictive ability. Under **Evidence**, choose **Different label**, **Deferred**, **New mismatches** when present, or an individual recorded label to inspect the original rows. **Gained** and **Lost** isolate records where only one approach matched. A suggested classifier is compared with the keyword rule, and a suggested rule with the fixed label. A match means agreement with the export, which can itself be wrong. **New mismatches** include cases where the simpler method would have asked a person. GENOME holds the trial when new mismatches occur, a new label appears or training labels have no test examples. Check the cost of correcting a mistake against the manual review it would replace. Training examples are separate from these comparisons. If no approach improves on the fixed label under the screening criteria, no labeling opportunity appears.

This screening handles 36–300 rows, up to 24 columns and 4,800 cells per table, with a shared processing limit. It infers fields from the training records, checks for repeated wording and direct label clues, and needs at least ten usable comparison rows.

**Test on later cases.** Include both `input_available_at` and `label_available_at` in your export, with timestamps such as `2025-04-09T12:00:00Z`. The first marks when the original text was available. The second marks when the answer became known. GENOME sorts by input time, holds out the last third and keeps simultaneous inputs together. Training excludes outcomes that arrived at or after the cutoff. Open a result to verify the original row. Missing, ambiguous or invalid timing in these fields prevents a labeling suggestion. Without either field the comparison uses file order only. Confirm that earlier text was never revised to include later information. An exploratory match still needs independent validation. No records are modified.

**What should we build with these files?** Select a group in **Explorer**, choose **Explore AI uses**, and open the **Opportunity shortlist** in AI Studio. Browse the ranking eight proposals at a time. Select a proposal to see the evidence, a sample task, staffing needs and how to test it. GENOME distinguishes potential model applications from simpler options like a routing rule or a moving average.

- **Ticket history** — Paired intake and independently reviewed outcomes show actual routing effort and disagreements. Move from the suggestion to **GENOME AI Replay** to confirm the historical inputs and run a local test. One verified queue calls for a rule review first.
- **Reviewed answers** — Use Question and Approved Answer. Conflicting answers for the same normalized question trigger a reconciliation review. Repeated replies can favor a response library. Diverse pairs may support retrieval. For a Prompt and Target Output export, 100 or more distinct conflict-free examples can prompt a comparison with fine-tuning. This count is a screening rule, not a sufficiency guarantee or permission to train.
- **Image manifests** — Use Image ID with Verified Label or Inspection Note. GENOME checks distinct identifiers, label support and caption diversity. It can suggest visual triage or multimodal search. Only the manifest is assessed. It does not open linked images, verify their contents or train a vision model.
- **Unusual measurements** — On a regular series, compare readings with the previous 12. A change from a constant history or a departure over 3.5 scaled median absolute deviations is a review lead. When the deviation estimate is zero but past values vary, the check skips that point. Inspect the original rows and rule out seasonal or planned changes.
- **Order history** — Use a completed order export with `Order ID` and `SKU`, one product per line. Duplicate lines count once per basket. The browser looks for a product that appears more often with another than without it, across at least 20 orders. It compares separate 95% Wilson intervals, skips a table with oversized baskets (over 25 products), and shows one promising pair per table. Multiple comparisons, bundles and promotions can be misleading. Test on a later cohort before a controlled trial.
- **Workflow logs** — Provide one process per CSV or TSV with `Case ID`, `Step` and `Event Time`. Use UTC timestamps such as `2025-06-14T16:04:00Z`. A consistent next step in at least three distinct cases suggests a rule to investigate. Repeated visits in multiple cases suggest a review of the workflow. Tied events exclude that case. Waiting time is not labor.
- **Customer workflows** — Include a single Customer or Account column to find repeated paths and open the original event rows. In AI Adoption, select the customer workflow and confirm the history to test it. Replay compares each customer’s earlier pattern with the common path on later cases. It needs at least 12 completed earlier histories and 6 later cases. This local comparison tests a lookup rule. It does not establish that a process was correct or that automation saves money.
- **Historical metrics** — Use one consistently defined series per measure with a Date column in YYYY-MM-DD format and at least 12 regular observations. For measures such as shipments or demand, GENOME compares the last value, three-period mean and three-point linear trend. Each forecast in the final third uses earlier observations only. Lower mean absolute error is better. Validate on a fresh period before investing.
- **Related texts** — Repeated shared terms suggest topics for cited search. A directed path through three documents on the same topic can suggest retrieval along a reference graph (GraphRAG). Check the cited mentions and confirm their meaning. These proposals do not prove dependency or authorize training.

The shortlist shows up to eight suggestions. It screens up to 100 qualifying files and 1.2 million text characters in the selection, using the first 16,000 characters per document for shared vocabulary. It skips restricted sources, incomplete text and unresolved duplicates. Its ordering favors observed work or exceptions, distinct source support and lower estimated effort, with a penalty for outstanding source checks. Compare the business relevance of each proposal before choosing one. Ticket routing, workflow handoffs and forecasting support local tests. Other suggestions remain proposals.

### Find opportunities through Ask

Ask **What AI solutions could we build with our data?** from the workspace or ask a selection in Explorer. GENOME highlights up to three opportunities from the AI Studio shortlist, including simpler checks when a model would add little. Open the evidence in the answer, or use **Open in AI Studio** to inspect an opportunity. If your current investigation contains a different set of files, ask from that selection or clear it before switching.

Ask **Which workflows can I test with AI Replay?** to focus on candidates with a historical test. A suggestion still needs a check of timing, permissions and data quality. A missing suggestion does not rule out a useful application outside the checked records.

### Cross-check documents against a register

Open **Which fields need attention before automation?** to compare fields across the selected registers. The list ranks differences and unusable values on uniquely linked rows. It shows unlinked rows separately. Choose a field to review the original pairs.

Select a CSV or TSV register and at least three complete text documents. In Explorer choose **Explore AI uses** and open a **Cross-check** opportunity. For example, a document with `Glaze Lot ID: L-102` and `Cone Rating: 7` on separate lines can match a register with the headers `Glaze Lot ID,Cone Rating`. Other labels work too. Use a named ID, number, code or reference containing a digit. Identifiers must match exactly, including case.

The comparison requires at least three one-to-one matches with varying document values. It excludes conflicting identifiers, repeated labels and ambiguous matches in the screened records. Values are compared as text after trimming outer spaces. **Check ID**, **Inspect file** and **Inspect row** open the original passages. Check dates, units, permissions and source authority before acting. This read-only check does not train a model or change records.

### GENOME AI Replay for knowledge search

When weighted search misses the same verified article version in the top three at least twice, select its dated filter. GENOME counts each version separately and shows up to six recurring misses. Open the verified article to check the original record available at question time. Compare the questions, missing shared terms and word-overlap results. Replay requires a version of every verified article available at question time.

In [AI Pilot Lab](https://este729z.github.io/genome-early-access/#mine-pilot), open **Prepare my own data**. Select one complete, authorized question log and its article archive in Explorer and choose **Explore AI uses**. Choose **Review test** for **find the right article** and verify the history before running the test. If multiple archives or logs match, select only the intended pair. Other files stay outside this test.

- Use 4–300 independent questions with columns `Case ID,Question,Asked At,Verified At,Relevant Article ID`. Include one independently verified article ID per question. The review must follow the question. Remove duplicates, copied answers and identifying details.
- Include up to 300 historical article versions with columns `Article ID,Available At,Article Text,Retired At`. Leave retirement blank for current articles. Match IDs exactly. Use UTC timestamps like `2025-06-03T12:30:00Z`. Each question needs at least four articles available strictly before it and still in use. Use a complete archive with the same access rights for every case.
- Use short IDs containing letters, numbers, periods, hyphens, colons or underscores. Include 2–80 words per question and at least three per article. Each file must fit the full text preview and privacy screen, with a maximum of 600,000 characters per file.

Use at least two distinct search terms per question. Replay flags repeated questions even if the same words appear in a different order or more than once.

Compare the share of questions with the verified article first, anywhere in the top three, or with no clear result. **Δ pp** shows weighted search minus word overlap in percentage points. Open a result in either ranking to see the historical article. A lower unanswered rate alone does not establish better accuracy.

Weighted search (BM25) emphasizes distinctive terms and accounts for article length. The comparison counts distinct words in common. Both rank the historical text from the question alone. A tie or zero score ends the returned list. The rates include every accepted question, even when there is no clear hit. **Gained** and **Lost** compare first matches. Open **Why were verified articles missed?** to see vocabulary gaps, ties and lower rankings. Use **Compare the words matched** to inspect individual cases. Choose a question or article ID to inspect its row. A missed reference can have other useful alternatives. Review the sample and repeat on fresh questions before investing. This measures retrieval, without generating answers or estimating financial returns.

### Where does work come back to the same team?

Select a complete CSV or TSV event log in Explorer and open AI Studio. Use one row per event with **Case ID**, **Stage**, **Timestamp** and **Team**. Use unambiguous timestamps with a time zone. Look for **Review handoffs** when at least two distinct cases return directly to the sending team. Open any step to see the original row.

GENOME groups consecutive events from the same team. For each route it counts each case once and measures the first direct return from receipt to return. The denominator includes cases sent along the route that have no recorded return. Histories with tied times, missing teams or identical event sequences are skipped. Up to three recurring routes can be suggested per log. Elapsed time includes waiting. Check whether a return is required before changing the process.

### GENOME AI Replay for workflow handoffs

In a later case, expand **Why this prediction or deferral?** to compare earlier cases with the same opening against all earlier cases at the same second step. Expand an outcome and select a step to reopen its original row. The first group is part of the second, so do not add their counts. Check unusual paths before using a suggestion in practice.

Open **Which handoffs went wrong?** to see up to six pairs of suggested and observed steps. Choose a pair to review original cases where either method made that mistake. The comparison uses only scored cases.

**Scored** shows the share of all later cases with both a prediction and a clear outcome. Accuracy uses only those cases. Select **Needs review** or **Unknown outcome** to inspect gaps. **Check first** appears when the two methods disagree on cases with missing or ambiguous outcomes. Replay shows how much these cases could change the difference in correct predictions. Open **Excluded** to check the records left out before scoring. 

Select an event CSV or TSV in Explorer and choose **Explore AI uses**. Try columns `Case ID`, `Stage` and `Timestamp`, with one row per event and UTC times like `2025-06-03T09:15:00Z`. Use independent cases starting at intake. When several paths converge at the second stage and then split, open **Predict the next handoff**. Confirm the history and choose **Test against my historical data**.

Replay groups by case and orders by the second event. It needs at least 12 earlier cases with a third event observed before the cutoff and six later cases. It compares the usual next step after the first two stages against the usual next step after just the second. The pair must have at least three examples with at least 75% agreement. A tied stage-only benchmark or insufficient history sends the case to review.

Compare accuracy on the same scored cases. Check coverage, missing outcomes and **New errors**. Open **First**, **Second** or **Outcome** to check the original rows. Repeated opening events with identical timestamps and stages across IDs are excluded. Confirm other potential duplicates independently. Matching recorded behavior does not establish correctness or savings. No workflow is changed.

### GENOME AI Replay for forecasts

Expand the count of low and high forecasts. Compare model and baseline direction, then open the biggest underestimate or overestimate to inspect the actual value and earlier inputs.

Monthly and quarterly reports can use a consistent calendar day or the last day of each period, including February in leap years. Keep one observation per period at the same UTC time. Replay checks the previous year as a seasonal benchmark when the training history covers at least two cycles. Add `Forecast Units` and `Forecast Issued At` alongside `Units` to compare with your recorded forecasts. Enter costs to see the highest operating cost per period that still gives a positive net benefit over the test period. When both comparisons are available, the limit must beat both.

Select a CSV in Explorer and choose **Explore AI uses**. Try columns named `Date` and `Units`, with one row per period and 24–500 regular observations. Select **Units planning** in the opportunity shortlist. Confirm the units are consistent and earlier values were available at the time, then choose **Test against my historical data**.

GENOME picks a simple benchmark using the earlier part of the series. For each period in the final third it fits a local regression using only past observations and predicts one step ahead. Compare average absolute error, inspect the largest miss, and open the original rows for the outcome and the three recent inputs. To include your own recorded forecasts, supply `Forecast Units` and `Forecast Issued At`. Each test forecast must have been issued on or after the previous observation and before the target. Check that the dates are authentic and the series has no later revisions. A missing or late recorded forecast prevents a positive pilot recommendation. When Replay uses a seasonal comparison, open the benchmark row to check its value.

Enter the cost of overestimating and underestimating each unit, setup and per-period costs to compare scenarios against the simple benchmark. Results cover the test periods only. Confirm findings on fresh data before committing resources.

### GENOME AI Replay for ticket routing

#### Compare a candidate with staff on a separate workload

In **Explorer**, select four authorized, de-identified CSV or TSV exports together and choose **Explore AI uses**. Use the two ticket layouts below for each of two periods. In **AI Pilot Lab**, expand **GENOME AI Replay · IT ticket routing** if it is closed. Choose the earlier and later intake and outcome files, and confirm the review conditions.

**Freeze predictions** runs the local text classifier on later intake subjects. Historical routing decisions must precede the first later capture. Late verifications are excluded from training. Repeated incidents and similar subjects are isolated. Keep ticket IDs distinct across periods, preserve incident IDs across related copies, and supply up to 3,000 tickets combined.

Choose **Compare with verified outcomes** to score the frozen predictions. Inspect new errors, potential corrections and abstentions. Open a ticket’s intake and reviewed outcome to check the evidence. Staff accuracy uses the same answered cases. The 95% interval assumes independent cases. Confirm the workload represents your intended use before drawing conclusions.

**Waiting for reviews?** Keep earlier history complete. Include every later intake, but omit pending tickets from the later outcomes export until independently verified. Keep the header even if no outcomes are ready. **Awaiting verification** opens the original tickets. Provisional results separate verified cases from missing outcomes and show the best and worst possible net error difference on the eligible workload. A deferral leaves the decision with staff. These bounds are not a forecast. Reopen the four exports with the completed outcomes and rerun before relying on the comparison.

This is a read-only batch shadow test. Outcomes stay outside prediction. The browser screens all selected files for sensitive content. No routing, deployment or production savings are implied. Changing the file roles or clearing consent discards the comparison.



**If a historical Replay report closes after a change**, check the selected exports and their permissions. When Replay detects a different selection or a restricted source during use, it clears the previous report and cost estimate. Select the authorized files, confirm the review conditions and run a fresh test.

**Why did AI choose that queue?** Expand a tested ticket and select **Explain the AI decision**. Compare the two leading queues, remove one word at a time in the automatic sensitivity test and open the original training records. GENOME tests the first eight recognized words and shows up to two examples per queue. This explains classifier behavior without changing the trial.

Open **Errors vs manual reviews** after running a ticket pair. Compare staff, keyword routing and the classifier on the same verified cases. A deferred ticket uses the original staff decision. Expand any queue that performed worse despite a better overall result to inspect the intake and verification records.

**Recurring routing mistakes** highlights a wrong destination repeated across two or more UTC decision weeks when staff chose the verified queue. Open the affected tickets and outcomes. The counts reflect the current search before outcome filters.

Under **Results by verified queue**, compare tickets where only the rule or only the classifier was correct. Both methods fall back to the original staff route for deferred tickets. Select a queue, then choose **Only rule correct**, **Only classifier approach correct** or **Different final routes**. Use the case filters underneath to narrow those tickets without changing queues. A deferred method can win because the original staff route was correct. Open a case to see which method deferred.

With no personal files loaded, [open AI Pilot Lab](https://este729z.github.io/genome-early-access/#mine-pilot) and choose **Try AI Replay with sample tickets**. The local classifier trains on 12 fictional tickets. It matches the generated outcomes for six of eight later tickets and abstains on two. This sample is too small to justify a pilot.

- Check the two minimum counts. Predictions come from the test tickets, so the shortfalls can overlap.
- Compare AI and original routes on the same tickets. Dots show observed accuracy and lines show 95% Wilson intervals.
- Select a nonzero outcome count to inspect tickets. **Decision checks** flags queues with at least as many mistakes as correct predictions. With imported data, select a flagged queue to inspect its tickets and reopen original records. Selecting an outcome in the summary clears queue and rule filters for that test.

To find **AI Pilot Lab**, press **/** outside a text field, type **AI Replay** and choose **AI Pilot Lab**. Existing links to the [demo lab](https://este729z.github.io/genome-early-access/#ai-2) and [personal lab](https://este729z.github.io/genome-early-access/#mine-pilot) still work. With files selected in **Explorer**, choose **Explore AI uses**. In **AI Pilot Lab**, open **File requirements** or choose **Review test** under **Matched historical tests**. Check the selected inputs before running the test.

**Could AI help route IT tickets?** Open the intake and outcomes exports in **My workspace**. When a mixed folder contains one matching pair, GENOME identifies the two files. Check their names and choose **Test ticket routing in AI Studio**. In **AI Pilot Lab**, confirm the source conditions only if they hold, then choose **Test against my historical data**. GENOME trains a local classifier on earlier verified examples. Compare its decisions with actual human routes, inspect original rows and enter your own costs. This is a retrospective test, with no live routing or external inference. Filter by verified queue to check new mistakes and deferred tickets. The calculator also shows the review time and monthly ticket volume needed for a positive first year.

Use a complete, authorized pair of CSV or TSV exports with the exact columns below, in any order. Leave out extra fields, later notes and personal information. For larger collections choose a representative, time-bounded cohort before exporting. Replay accepts up to 3,000 matched tickets, subject to browser preview limits. Partial, masked or flagged tables are ineligible.

- **Intake** — `Ticket ID,Incident ID,Captured At,Initial Subject`
- **Outcomes** — `Ticket ID,Routed At,Agent,Human Route,Verified At,Verified By,Verified Route,Manual Minutes`

Use ISO timestamps with a time zone, such as `2025-06-14T16:04:00Z` or `2025-06-14T12:04:00.125-04:00`. Ticket routing accepts up to three fractional digits, compares instants in UTC and preserves the original row. Column names can use spaces, hyphens, underscores or camel case. For example, `Initial Subject` and `initialSubject` name the same field. Keep each field exactly once. Capture the original subject strictly before routing. For a standalone ticket use its ticket ID as the incident ID. Give all related copies the same incident ID. Use distinct pseudonymous IDs for the original agent and the independent reviewer. Verification must follow routing. Measure only time spent routing, in minutes. GENOME checks the recorded fields. You must verify export provenance, subject history and reviewer independence.

You can also choose **Explore AI uses** in **Explorer**. In a mixed selection only the two matching exports enter the routing test. Confirm that they cover the same cases. If more than one intake or outcomes export matches, select just the intended pair in **Explorer**. Sensitive or incomplete exports are ineligible. In **AI Pilot Lab**, expand **GENOME AI Replay · IT ticket routing** if it is closed. The split uses routing time near the 60% mark, keeping tied times together. The local Naive Bayes model trains on original subject words and routes verified before the split. Both the classifier and keyword rule ignore common reply and forwarding prefixes, external mail tags and recognized bracketed ticket numbers. Inspect the original subject in the case evidence. Replay groups incidents and subjects linked by at least 80% word-set overlap before testing. A later case can connect earlier duplicates. Test groups touching training are excluded. Different wording or an incorrect incident ID can hide related cases.

**Inspect a routing case.** After evaluation, select a count under **Inspect test tickets** and open a ticket. **At decision time** shows the original subject and the suggestions Replay made from it. **Withheld until evaluation** shows the staff baseline and the supplied outcome with their times. Open **View input evidence** and **View outcome evidence** to check the two original rows. An abstention leaves the decision with staff and contributes no accuracy comparison. Clearing the confirmation removes the report. Confirm and run again to see new results.

**Simulation** marks what-if estimates based on these tickets. No live routing or realized savings are measured. The paired test assumes independent tickets. Reviewer identity and independence remain your responsibility.

**Compare with a simpler rule.** A word of at least three characters qualifies when it occurs in at least three earlier training tickets, always with the same verified route. Conflicting or absent matches defer to a person. The full-cohort comparison keeps the original human route for each deferred case. Open **Different final routes** to see where the two approaches disagree. Expand a case to inspect the rule and its earlier intake and review rows. A win may reflect the fallback decision. It does not measure how a person would use a suggestion in production.

Enter separate setup, operations and review assumptions for the rule to see the first-year difference at the same volume and labor cost. If the rule matches or beats the classifier on accuracy and coverage without more new errors, Replay requires rule costs before recommending AI. Check any queue where wrong suggestions equal or exceed correct ones. Such a queue prevents a positive pilot recommendation. Replace placeholder identities or outcomes before testing. If recorded work time exceeds the capture-to-routing interval, check the affected records before estimating returns.

**Interpret the comparison.** Accuracy compares the same predicted cases with verified routes. Coverage includes deferred cases in the denominator. A correction is a correct suggestion where the original decision was wrong. A new error is the reverse. Inspect each with **View input evidence** and **View outcome evidence**. The 95% interval describes uncertainty in accuracy among predictions under an independence assumption. It does not prove a significant improvement.

**Estimate value.** Enter expected monthly volume for comparable eligible cases, hourly labor cost, setup and operating costs in USD, and a positive review time for each suggested route. Uncertain cases retain the original workload. The annual estimate scales net routing minutes across the tested cohort to twelve months and subtracts operations and first-year setup. Payback uses positive monthly net value rounded up to whole months. The maximum review time is the highest time per prediction in 0.01-minute increments that keeps first-year value above zero. The minimum monthly volume counts all comparable eligible tickets, including deferrals. Each threshold changes only that input while holding the observed mix and other assumptions fixed. The queue filter affects individual case review only. Financial estimates use the entire test period and exclude unpriced consequences of routing errors. Validate with a supervised prospective pilot before relying on projected savings. No staffing changes or cash savings are assumed.

**Comparing reports with folders and files** — GENOME excludes explicit folder rows from file totals so folder sizes don’t count twice. Expand the excluded rows in a comparison to inspect the original records. Reports need file rows with unique locations and valid byte counts. Unknown object types and ambiguous rows can block a comparison.

**Do these storage reports overlap?** Select 2–12 complete exports in Explorer and choose **Investigate selection → Check report overlap**. Use the same source and filters. Review repeated paths with matching sizes separately from conflicting readings. Select a report to inspect the original row. Matching names and sizes cannot establish identical content or physical savings.

**Which projects grew most?** Select 2–12 complete CSV or TSV storage reports in Explorer. Choose **Investigate selection → Growth by business area** and check the export order. Select a project, department or other reported group to open the files and original byte counts behind its net change.

Use **All reported paths** to reconcile first and last totals, including paths absent from one export. A changed label removes the first reading from its previous group and adds the last reading to its new group. This can shift a department’s total without changing overall storage. **Stable paths** isolates paths with the same usable label in every report. A missing path alone cannot establish creation or deletion. Choose **Largest decrease** to find shrinking groups or **Label changes** to compare consecutive exports and open both source rows. In Ask selection, try `Which files changed department in folder "Team"?` or `Which projects shrank most?`

Use the same location, filters, full paths and logical byte counts in every report. Include a common column such as Project, Project ID, Team, Department, Application, Business Unit, Workload, Cost Center or Owner. In **Ask selection**, try `Which projects grew most in folder "Engineering" in bucket "NAS"?` or `Show storage growth by department`. The folder and bucket match exactly, including case.

In **Stable paths**, GENOME compares the first and last readings on paths present in every export with a consistent label. The largest net increase ranks first. Gains and losses show how much individual paths grew or shrank. Open **Incomplete history**, **Changed label** or **Missing or unusable label** to inspect exclusions. Business labels identify where the change occurred. Check the underlying records before attributing it to a particular decision or estimating physical storage costs.

**Explain a storage change.** In a fresh workspace, load 3–12 complete CSV or TSV inventories and choose **Compare storage over time**. With one export, choose **Explore largest folders**. With two, choose **Compare both inventories**. If other files are loaded, select only the exports in Explorer and open the selection to investigate. Put them in observation order. Each export needs a path and bytes column, with the same bucket or container convention throughout. Under **What drove the change?**, choose a value to see exactly which records grew, shrank or appeared on just one side of that interval. Select a size to open its source record. A path missing from one export could reflect different coverage.

For three or more ordered inventories, the comparison highlights where shrinking and growing files offset one another. Open either direction to inspect the paths. Files listed only on one side are counted separately.

**Track paths across inventories.** Select 3–12 comparable exports, choose **Compare storage over time** and put them in order. Inspect paths first listed later and still present, or paths that reappear after a gap. Select a size to open the original record. Missing entries can reflect coverage changes. They do not establish creation, deletion or zero size.

**Ask about changes across inventories.** Select 3–12 comparable exports and confirm their order. Ask “Which files grew most in folder "Finance"?” or add `in bucket "archive"`. Follow with “Which ones shrank most?” or “Which ones reappeared?” to keep that scope. Folder prefixes and bucket names are case sensitive. Growth rankings use the first and last sizes for paths listed every time. Open a size to inspect the record.

Enter observation dates in **When could we reach a storage limit?** Set the capacity, any other usage and the percentage at which you want to act. Compare net growth with increases alone. Add **Plan through** to see the projected usage, minimum logical limit and additional capacity needed for a date such as a cutover. The estimates extend from the last export, hold declines flat and show each rate separately. Select a row label to inspect the underlying exports. Open the records behind a forecast to check for changes in coverage.

**When should we start?** Enter **Days to add capacity** for ordering, provisioning and checks. The forecast subtracts that many calendar days from the first projected daily reading *above* your threshold. Exactly reaching it is still within the allowance. Add a budget below to compare how long it would extend coverage if available in time. Choose a scenario to inspect the two snapshots. Historical rates are alternatives, not guarantees. Check current usage if the start date has passed.

**Compare expansion costs (optional)** uses your monthly USD rate per additional GB, TB, GiB or TiB. Select the unit on the quote, even if the storage limit uses a different unit. Enter an extra monthly budget to see which scenarios fit. A zero budget means no expansion. **Usage to avoid** is the gap between projected logical usage and what fits under your chosen percentage after buying the affordable capacity. Select a scenario to inspect the changes before deciding what to do. This estimate assumes a flat rate prorated by byte, rounds up to cents and excludes existing charges, minimum purchases, transfers, taxes and discounts.

### Compare cloud exports

**Review business signals.** Choose related CSV or TSV files in [My workspace](https://este729z.github.io/genome-early-access/#mine). When Home offers **Review business signals**, open it to check the loaded tables. To narrow the scope, select files in Explorer and choose **Investigate selection → Business signals** to compare active assignments across teams, review recorded rework or find completed orders where billing differs from the contract or cost exceeds revenue. Open a timeline row or **Evidence** to check the original records. These are leads for review. Confirm scope, credits and adjustments before acting.

**Compare delivered files.** Add an optional **Output Path** column to the assignment export. Select the export and both outputs together. Use the exact, unique paths shown in Explorer, including folders and capitalization. Open either output from the overlap timeline in Business signals or Ask. A shared file, two files with identical bytes and different files are reported separately. Empty files or incomplete comparisons cannot establish a content match. Identical copies may be intentional and do not establish wasted effort.

In Explorer’s **Business signals**, choose **Compare images** on an overlapping assignment to check two different selected images. Switch between the two teams and **Changes** to see where pixels differ. Each orange cell includes at least one changed pixel. The count uses the full image, even when the preview is smaller. The check stays in this tab. It requires equal dimensions, at most 12 MiB per file, 8,192 pixels per side and 4,194,304 pixels per image. Use uncompressed 24-bit BMP, or static PNG or JPEG where local browser decoding is available. A visual match can include different file metadata. Color management, compression and transparency can affect comparisons. Confirm responsibilities with the teams before combining work.

**Are two teams doing the same work?** Ask that question about assignment exports, or open **Business signals**. Select either team in a timeline to inspect its source row. The highlighted dates show when schedules overlap. Matching tasks need review because independent checks may be intentional.

Add **Task ID** or a specific task description under **Task**, **Task Name**, **Activity** or **Work Description**. Without an ID, a description needs at least eight letters or digits and must differ from the project and deliverable IDs. GENOME compares exact task IDs and descriptions, with the same role or responsibility when supplied. Use consistent columns across exports. Different roles, conflicting labels or missing fields on one side can leave a schedule overlap without a task match.

For deliverables with more than two active assignments, the timeline counts days with one or multiple teams and shows peak team count. Overlapping pairs never count the same day twice. Gaps are excluded. Expand **Other assignments counted** on the first comparison for that deliverable to inspect every contributing record.

Try “Show overlapping assignments” to see the longest overlap per deliverable alongside the longest for each matching task. Shared days can appear in more than one comparison. They do not measure labor hours or establish savings.

**Where does rework take the most time?** Select process exports and ask “What drives rework?” GENOME ranks steps by minutes across all qualifying rework events. Select a recorded reason to review the original rows. Include a Reason, Rework Reason or Reason Code column to see the breakdown. A label describes what the record says. It does not establish the root cause or prove the time was avoidable. Missing, unusable or conflicting reasons count toward the time and appear as Unspecified. Narrow the selection to compare another team or period.

**Check billing in both directions.** Ask “Show billing differences” or “Which orders were overbilled?” Open **Business signals → Billing & cost** to filter by direction when there are multiple categories. A bill above contract may reflect approved changes, fees or taxes. Verify the original order before taking action.

**Ask across these checks.** Try “Show overlapping work, repeated rework and billing gaps” or “Which orders sold below cost?” in Ask GENOME or the selection’s Ask field. Each check reports leads or missing qualifying data separately. Select a source row to review the original entry.

The panel appears when GENOME recognizes one of these sets of columns. Header case, spaces, hyphens and underscores are interchangeable.

| Check | Required columns | Evidence |
| --- | --- | --- |
| Overlapping assignments | Work ID, Team, Project ID, Deliverable ID, Start Date, End Date, Status | Two distinct teams with active or in-progress assignments for the same project and deliverable IDs. Dates use YYYY-MM-DD and include both endpoints. Review overlapping dates and separately identified matching tasks. Confirm whether the teams have complementary duties. |
| Repeated rework | Event ID, Process, Step, Minutes, Outcome | At least two events marked Rework or Reworked at the same process and step. Minutes must be nonnegative whole numbers. Minutes include every qualifying event with a unique ID in the checked tables. Up to 20 steps are shown, ranked by total rework time. Steps with no recorded minutes are omitted. |
| Billing and cost | Order ID, Status, Currency, plus Contract Amount and Billed Amount or Revenue and Cost | Complete, completed, fulfilled or closed records only. Use a three-letter currency code and nonnegative decimal amounts with up to six fractional digits. Amounts on each row must use the same currency, period and accounting basis. A gap alone cannot establish collectible revenue or lost profit. |

Select related records that share an ID system. Within each check, repeated IDs are excluded even across files. GENOME uses complete, visible tables with one header row and up to 500 data rows and 80 columns per file. The review covers up to 12,000 rows and two million text characters across the selection. Unsupported, masked, malformed and incomplete tables can reduce coverage. The excluded row count applies to checked tables. Rework shows up to 20 steps. Billing and cost results span all eligible rows in the checked tables. A missing signal does not establish that an issue is absent.

**Compare invoices with contracts.** Select separate order, invoice and optional credit exports. Open **Business signals**, or ask “Reconcile invoices with contracts including credits.” GENOME matches the account and order IDs, compares the contract amount with invoices less credits and opens the source rows. Try “Which orders are missing invoices?” or “Which invoices have no contract?” to review unmatched records. Results describe only the files in scope.

Use one CSV or TSV table per record type with one row per document. All tables need **Account ID** (or **Customer ID** consistently), **Order ID**, **Currency** and **Status**, plus the following columns.

| Export | Additional columns | Included statuses |
| --- | --- | --- |
| Orders | Contract Amount | Complete, completed, fulfilled, closed |
| Invoices | Invoice ID, Invoice Amount (or Billed Amount) | Issued, posted, paid, final, finalized, unpaid, partially paid, overdue |
| Credits | Credit ID, Credit Amount | Posted, issued, applied, final, finalized |

Use exact IDs, the same accounting period, tax basis and units, and positive or zero amounts without currency symbols or grouping separators. Enter credits as positive reductions. A credit with an Invoice ID must reference an invoice on that order. Invoices and credits are compared by recorded amount, regardless of payment status. Include all relevant credits and amendments. The browser cannot detect an omitted export.

An order needs exactly one contract, at least one invoice, one currency and no more than 12 supporting rows. Reused IDs, ambiguous matches, unsupported statuses or credits above the invoices prevent a total. Remove unreadable or partial tables before comparing. Use the page buttons to review all differences and exceptions. Ask lists differences and unresolved orders before matches when reconciling separate exports. Missing records and differences require review before action.

**Review a live listing.** Choose [Amazon S3](https://este729z.github.io/genome-early-access/#connections-s3), [Azure Blob](https://este729z.github.io/genome-early-access/#connections-azure) or [Google Cloud Storage](https://este729z.github.io/genome-early-access/#connections-gcs) and open its reader. Use only an authorized temporary link in the separate reader tab. Confirm the destination and prefix before reading. Drill into folders, search keys and compare recurring names by size. Choose **Review in GENOME**, return to the original tab and select **Analyze listing**. No file contents are fetched. Matching sizes alone cannot establish duplicate content or savings.

For Google Cloud Storage, use a [V4 signed URL](https://docs.cloud.google.com/storage/docs/access-control/signed-urls) for a bucket listing at `https://storage.googleapis.com/BUCKET`. The reader accepts service-account RSA signatures with region `auto`, GET, only the host header signed and up to 60 minutes of validity. Allow GET from the site origin in bucket CORS. Use a narrow prefix that fits in one complete response (up to 1,000 objects, 4 MiB XML and 128 KiB normalized JSON). Treat the link as a secret. Browser and network tools may log it. The browser workflow was tested with a simulated service response. Live Google account access remains unverified.

**What the reader accepts**

- Amazon S3 requires a regional HTTPS presigned ListObjectsV2 GET, valid for at most one hour, with a standard bucket name without dots. Use a complete page of up to 1,000 objects. Request a narrower signed prefix if the page is truncated.
- Azure Blob requires a public Azure endpoint and HTTPS container service SAS with list-only permission, expiring within the next hour. The optional prefix filters the results within the authorized container. It does not restrict the SAS. The reader accepts up to 1,500 objects in 12 pages.
- Both require the storage owner to allow browser GET requests from `https://este729z.github.io` through CORS. Allow only trusted origins. The limit is 4 MiB of response data and 128 KiB of normalized listing JSON. Incomplete reads are discarded. These flows were checked with synthetic provider responses. Account settings and policies can prevent access.
- Treat links as secrets. Never use account keys, passwords or long-lived tokens. Decline any offer to save a link. Network logs and developer tools may record it. Use **Clear** to remove the review from the reader. If the handoff expires, reopen the reader or save and inspect a JSON copy locally. Use a saved export when direct access is unavailable.

**Inspect saved cloud listings.** Choose [S3 or compatible](https://este729z.github.io/genome-early-access/#connections-s3), [Azure Blob](https://este729z.github.io/genome-early-access/#connections-azure) or [Google Cloud Storage](https://este729z.github.io/genome-early-access/#connections-gcs) in Connections. Select a saved ListObjectsV2, Azure CLI blob list or objects.list JSON file respectively. Review the names and sizes, choose **Analyze listing**, then select a record to inspect the source. Only exported metadata is analyzed locally. There is no remote sign-in, bucket scan or object download. Use complete ungrouped exports up to 128 KiB and 1,500 unique objects. Compare only matching scopes.

**Compare like-for-like cloud listings.** Import saved object listings through Connections. Select two in Explorer for a comparison, or 3–12 for history. GENOME flags different providers, reported locations or prefixes before calculating changes. When scope details are missing, check your export settings. An omitted path alone cannot establish a deletion.

**Compare saved cloud inventories.** In Connections, choose your S3-compatible, Azure Blob or Google Cloud Storage source and select two complete JSON listings together, or three to twelve for trends. Review the order, location and filters before comparing. You can start comparing while GENOME checks for references in the background. If the export omits its scope, confirm it yourself. Limits apply per file (128 KiB, 1,500 objects). This reads local reports without connecting to the account. Missing paths alone cannot establish deletion.

**Trace a cloud object across reports.** Select three to twelve complete saved JSON listings in [Connections](https://este729z.github.io/genome-early-access/#connections). Check their order and scope, then expand **Trace an object**. Search for a key or bucket, or filter for paths that reappear after a gap, reverse growth direction or change metadata at the same size. Open a lettered report to inspect the exact original record. The timeline follows selection order. Missing listings do not establish deletion.

**Spot changes hidden by equal sizes.** In Connections, select two complete saved S3, Azure Blob or Google Cloud Storage JSON listings for the same scope. Under **Shared paths, same size**, inspect changes in reported ETags, versions, timestamps and storage tiers. Open either original record to verify a finding. Only valid fields shared by both reports are compared. Metadata cannot establish identical content or when someone last used an object. Direct listing readers collect fewer fields.

**Explain a change in object storage.** In Connections, select two to twelve saved JSON inventories for the same S3-compatible, Google Cloud Storage or Azure Blob scope. Check the displayed order and confirm any unknown scope. Compare adjacent reports, separate changes on matching paths from paths listed only once, and open individual records from either report. These are local comparisons of exported metadata. A missing entry alone cannot establish deletion.

## Follow links between files

In **Data Atlas**, trace a path and expand **Check the direction of each link** for routes with multiple links. The arrows show which file mentions which. A reference alone cannot establish a dependency.

**What would a change affect?** Use Data Atlas before moving, renaming or retiring a file. Start with the work that could be interrupted, then open the records to decide what needs testing.

**Try the [order history example](https://este729z.github.io/genome-early-access/#atlas-3-impact).** A database exports orders at 02:00 UTC. Dispatch reads that file at 03:00 UTC to prepare warehouse pick lists. If you move the file without updating Dispatch, warehouse staff could get their lists late.

1. Choose **02:00 UTC** to see when the orders database exports the file.
2. Choose **03:00 UTC** to see how Dispatch uses the file. **View source records** opens the export schedule, the Dispatch record and the proposed move.
3. Before retiring the old location, ask the owner to test Dispatch at the new one. **See the investigation** shows the wider impact.

**Try it with [your files](https://este729z.github.io/genome-early-access/#mine-atlas).** Choose a report and a document it names. Select the document to see which files mention it. Open a passage to check whether the report actually needs the document. A filename in a note is a reason to check. It cannot prove a live system depends on the file. Missing mentions can also mean GENOME could not read a file or you selected only part of a project.

**Explore connections.** In My workspace, Data Atlas uses the full content width. Open **Folders** or **Details** when needed. Choose the same button again or press **Escape** to close the panel. In Atlas or a personal relationship map, select a neighbor to follow its links. When files share a name, check the folder label or open **File details** for the full path. Choose the possible mentions to inspect references that could refer to more than one file. An ambiguous mention does not establish a link. Use **Back** to retrace your steps. Switch to **Connection matrix** to see direct links from rows to columns. Choose a count to open the supporting records. When a file names the same target repeatedly, the dashboard counts one link. The matrix counts evidence locations and offers up to eight passages per link. Ask can follow that link through intermediate files. Larger matrices show up to 16 items near the focus. The full reference list remains available.

**Read Data Atlas.** The selected file sits between files that cite it and files it names. The compact map previews up to five files per side, ordered by captured mentions. Choose a count to jump to the full list, or open **Which files are cited most?** to see what to review before making changes. Each citing file counts once, even if it mentions the same document repeatedly. Select a name to refocus, a quote for evidence or **Trace paths** for indirect links.

**Read the map.** A green outline marks the selected file. Amber arrows lead in from files that cite it. Turquoise arrows point to files it names. Expand either side for more than five files. Expand repeated mentions to inspect each passage. A mention alone cannot establish an operational dependency.

**Distinguish similar filenames.** Short labels use … for omitted text and may include a folder hint, a file number or words that distinguish similar files. Expand **File details** on a connection to confirm the full name and location. The original name stays intact.

**Find a file in Data Atlas.** Open **Find a file** above your relationship map. Search by any part of the original name or folder, including words hidden in a shortened label. Choose a match to center the map. **Back** returns to the previous file. Search covers files in this map only.

**File references.** Atlas checks visible preview text locally in a background worker. Opening a reference returns to its original wording, including Unicode names and relative paths. Large selections still have preview and link limits.

**Follow a relative link.** A reference such as `./Budget.csv` or `../Budget.csv` must resolve within the same imported folder tree. If a filename could refer to more than one file, inspect the possible matches before relying on a link.

**Explore larger relationship maps.** In Data Atlas, open **Connection matrix** and use **Find a connection** to jump to any pair in the current map. The matrix skips empty areas and displays up to 16 rows and 16 columns at once. Select a count to inspect its evidence. Counts reflect captured mentions within the preview limits, not verified dependencies.

### Trace a route and check alternatives

In **Trace paths**, choose an indirectly linked file to inspect the chain of references. When the preview supports it, the map shows a highlighted quotation. Open it to verify the source. A mention alone does not prove a business dependency. Press Escape outside a selector to leave Trace or the matrix.

**How are two files connected?** In **Find a file**, choose **Trace** beside a result to follow the shortest chain of mentions in either direction from the selected file. Check each passage and its direction. **No path shown** means the current map has no connecting chain.

**Follow growth into the map.** In [Home](https://este729z.github.io/genome-early-access/#home), select a department and comparison period. Choose **Inspect impact** on the leading growth finding to see that source in Atlas. To preview a move, open [Data Atlas](https://este729z.github.io/genome-early-access/#atlas-3), select a source and choose **Preview move**. Select a dependent to follow a shortest recorded route. Open each quote to check the read or write. Highlighted times and reader names come from those records. Plans and recovery instructions add context only. Check missing details and any equally short routes before relying on the example. At most four shortest routes are listed. The scenario assumes the original path stops working. No files are moved.

**Trace indirect references in Data Atlas.** Choose a file and open the connections reached through others. Browse files that cite it indirectly, files it cites through others, and connections that require switching direction. Choose a result to trace the chain and open the quoted evidence. A citation alone does not establish an operational dependency.

In **Trace paths**, choose a destination to compare up to six shortest routes through the links shown. Follow mentions, find citing files or explore either direction. Arrows always follow the source record. Open a passage at any step or select a file name to center the map there. File mentions alone do not prove operational dependencies.

When several shortest paths connect two items, **Trace paths** counts all of them, including paths beyond the first six examples. Check which links appear on every shortest path, then temporarily exclude one to see whether a longer route exists. This only changes the view.

In **Trace paths**, pick a destination and select an intermediate file to see a shortest route through it. Highlighted files form the selected route. Open the records below to check each connection. Shared steps apply only to the shortest routes in the displayed data. Use **Test another route** to leave out an intermediate file or all links between two adjacent items. Compare the new path length, open its evidence and see what becomes unreachable from the starting point. Expand a disconnected item with **Show original route** to inspect the excluded step and its supporting records. **Restore original map** returns to your route. In a personal map, choose **Trace paths**, then **Ask about these files** on a route to review the exact chain, read the cited passages and ask follow-ups within those files. This explores recorded connections only. It does not change files or establish operational impact.

In **Trace paths**, expand **Same excerpt** to open each occurrence of repeated wording. **Test without** compares the number of links before and after a temporary exclusion. If a file becomes unreachable, expand the list to inspect its original path. A missing route in this view doesn’t establish a business outage.

**Which connections would get harder to follow?** In Data Atlas, use **Trace paths** and **Test another route** to leave out a step or connection. Expand the longer paths to compare link counts and open evidence for both routes. The comparison uses only the links shown in the selected direction. It changes no files and cannot establish operational impact.

**Which files hold a group together?** In Data Atlas, expand **Files holding groups together** when the current group has such a file. Choose one to preview how the remaining files split without it. Open a group and select a member to trace the original path. Counts use checked mentions in either direction and exclude the selected file. This changes no files and does not establish a business dependency.

### Ask about references

**Trace a connection.** In Ask, enter `What connects "Plan.txt" and "Budget.csv"?` using two actual filenames. If names repeat, select **Open to check** to inspect the file, then **Use this file** to choose its location. You can also quote the full paths. The search keeps intermediate files in scope. Pin the result to reuse your chosen endpoints in this workspace. If you remove one of those files, the pin won’t silently switch to another copy. A chain shows who mentions whom. Open each source and check the wording before treating a mention as a dependency. Only the checked text in the question’s scope can support an answer.

**Ask about a path.** Ask “What connects "A.txt" and "B.txt"?” using your filenames, or choose **Ask about these files** in Trace paths. If there is no directed chain or immediate shared reference, Ask can follow a longer path in either direction using the same links as Atlas. Select a link to check who mentions whom. Mentions alone do not prove dependency.

**Choose the right copy in Ask.** Ask what connects two filenames. If more than one file matches, compare how many files mention each copy and how many it mentions. When the other file is known, Ask shows the shortest distance through checked mentions in either direction. Inspect the exact location or open the file before choosing. Missing links can reflect incomplete coverage. Expand **Full filenames and folders** in the answer to check each file.

**Trace names with punctuation.** Try “What connects «Research and Design.txt» and 「Plan.txt」?” with your own files. Keep each full filename inside its quotes. **Open mention** takes you to the passage, while **Referenced file** opens the file it names.

**Find files that cite the same sources.** In your Data Atlas, choose a file and expand **Files citing the same sources** when available. Compare the original mentions side by side or center the map on a shared file. Counts use distinct referenced files in the map, so repeated mentions count once. Overlap alone does not establish a dependency.

**Compare references in Ask.** Try **Compare references in “Memo.txt” and “Review.txt”** or **Which files cite both “Contract.txt” and “Terms.txt”?** Use quoted filenames or relative paths from your selection. Select a check mark to jump to the supporting evidence. The comparison counts distinct files in checked mentions only.

**Investigate just the overlap or differences.** In an Ask reference comparison, filter the table to **Both** or **Only** one document. Select **Ask about these files** to start a question limited to the listed files. For example, check deadlines in the sources both documents cite. A one-sided result describes the checked mentions only.

Ask uses the same visible reference boundaries as Data Atlas for citation rankings, move groups and file impact. A filename split across separate extracted passages does not count as a single mention.

### Investigate groups of connected files

In **Data Atlas**, open **Explore … separate groups** when the visible map has disconnected sets of files. Compare their sizes and select a file to inspect its links. Back returns to your previous focus. Only references shown on this map count. Ask also finds embedded quotation marks in complete CSV and TSV records. For example, ask `Which documents mention “Project "Mars"”?` and open the original field to inspect the stored wording.

**Ask about these files** in Data Atlas keeps questions within one linked group, even when other groups contain the same phrase. Choose **More tools** to review references, deadlines, potential sensitive information, file sizes or the most cited files. Use **Back to Data Atlas** after starting from the folder map. Group size counts each file separately and does not measure physical space used.

In **Trace paths**, follow the arrows to distinguish a chain of references from two files mentioning the same source. Select a step to jump to the supporting records. Repeated mentions expand separately for each direction. Choose **Ask about these files** on a route, then **Back to Data Atlas** or browser Back to restore the same trace and keyboard focus while its files and search are unchanged.

## Plan a move and check the copy

In Explorer, select an inventory with **Path** and **Bytes**, open its investigation, choose **Largest folders**, then **Check destination names**. Compare affected files and logical bytes across Windows, macOS and Linux. A file with several naming issues counts once per destination. This preview does not copy files or test destination access.

For loaded documents, select the files you might move and choose **Trace relocation impact across loaded files**. If links cross your selection, **Review by selected file** opens the incoming and outgoing mentions behind each count. Verify the original passages before assuming a dependency.

**Which files would need to move first?** In **Investigations**, select **Preview folder moves**, then **Trace relocation impact across loaded files** → **Preview a folder move**. Enter the destination and choose **Preview changes**. **In move order** shows proposed batches. **Blocked moves** identifies occupied paths and moves waiting on them. Only loaded paths are checked. Review the separate platform name checks and permissions before any actual move. No files are changed.

In **Preview a folder move**, compare proposed names for Windows, macOS and Linux. Open a platform to review conflicts with existing files and see what to check before copying. Counts cover distinct files in the preview, including files added by a linked move. Neighboring files outside the move are shown separately. Logical bytes measure affected file sizes, not physical savings. Actual behavior depends on the destination filesystem.

Planning to move a folder? In **Data Atlas**, narrow the view to the folder or filter and choose **Check links outside this view**. Only other files already loaded in this tab are checked. Separate counts show who refers to the view, which files it mentions, and who cites it through another file. Open a direct quotation or choose **Trace references** on an indirect route to ask about those files alone. Follow the same links from an investigation with **Check links to other loaded files**. A reference is a reason to check a path before a move. It does not establish that an application depends on it.

**Preview a move in Data Atlas.** Filter the map to the files you plan to move, then choose **Check links outside this view**. Try including another file to compare links that would stay inside the group with new ones to check. Open a mention for the original wording. Undo or reset the preview at any time. This uses checked filename references in loaded files. It cannot prove application dependencies, change your filters or move data.

Move previews keep links between added files available for review, even when no references cross the proposed boundary.

**Compare destinations** in an Atlas move preview to see which Windows, macOS and Linux naming rules affect your proposed files. Inspect flagged paths, choose a destination and enter a copy window capacity to plan the order. If another investigation is open, confirm before replacing it. These checks do not test permissions or free space, and no files are copied.

### Analyze migration impact and business dependencies

Choose **Solutions → My files → Migration impact analysis**. In **Analyze a table**, select the table and the analysis you need.

These checks use exports you select in [My workspace](https://este729z.github.io/genome-early-access/#mine-ask). In **Ask → Analyze a table**, open a complete CSV, TSV or visible workbook sheet with up to 500 data rows. Each check appears only when the table has the columns it needs:

- **Sequence application migrations** · `application`, `depends_on` and `earliest`, with the full plan columns described under [Search your documents](#search-your-documents).
- **Check migration impact** · `run_id`, `minute_utc` and `transfer_mbps`, one row per application per UTC minute.
- **Can we retire this storage?** · `source`, `check`, `subject` and `result`.
- **Review a business split** · `snapshot`, `asset_id`, `entity` and `grants`, with the matching access plan in the same selection.
- **Apply your relationship rules** · any data export together with a separate CSV or TSV model. Add `required_available` to simulate an outage, move or retirement.

These are read-only reviews of the records you supply. They do not connect to live systems, move data or prove that an application depends on another. GENOME Desktop is not required. To see a worked example with fictional data first, open [the order history data flow](https://este729z.github.io/genome-early-access/#atlas-3-impact) and expand **Simulate business impact**.

### Estimate transfer time and plan the copy order

**A name matches several files.** In personal Atlas, open the shared name to read its original passage and compare folders before following a link. GENOME leaves ambiguous references unlinked. Matches outside your selection have no path or Open button. Expand the selection to inspect them.

**Which old paths might still matter?** In a copy plan, select a wave to review copied files still mentioned by later or held files. The selected wave shows the logical size of copied targets still mentioned. Targets mentioned by both held and later files count only under held files. Choose **Review peak** from another wave to inspect the largest referenced total. Expand **How this is counted** for exact bytes. Open a mention to read its source. These figures do not measure physical space or additional copy requirements. Keep originals available while checking real applications and permissions. A mention alone cannot establish an outage or prove an original can be retired.

**Check destination names** in a storage export investigation. Compare Windows, macOS and Linux for the current selection, including a heatmap cell. For multiple buckets, compare separate destinations with a single merged folder. Select a conflict to inspect the original records. Paths use forward slashes as listed. This read-only preview does not check permissions, available space or existing destination files. Bytes are logical and counted once per platform, even if a record has several issues.

**Estimate transfer time** after checking destination names. Choose the platform and bucket layout, enter sustained Mbps, minutes per window and setup time per record. Inspect naming risks, items too large for one window and the original records assigned to each window. The estimate uses logical bytes in descending size order. It cannot infer dependencies, permissions, compression, available space or actual throughput from an inventory.

**Can we finish copying by a deadline?** Select files in Explorer, then **Investigate selection** → **Check a destination and plan copy order**. Choose a platform, set the maximum GB per window and choose **Plan copy order**. Enter sustained Mbps, window length and any per-file overhead. Open **Check a cutover date**, choose available days, enter dates to skip and reserve whole days for verification or recovery. Leave the reserve at zero to model copying alone. Select **Estimate time**. The calendar assumes one window per eligible day and includes the deadline. Open a window to inspect its source files. A proposed schedule must be applied to inspect its new order. Changing the schedule clears the previous destination check. When the schedule fits, check the latest starting date and spare days. When it misses the deadline, review the file count and logical bytes in affected windows. Open the first affected window to inspect its files. Held files remain outside this estimate. Reserved days are an allowance you choose, not a prediction of verification or recovery time. No files are transferred.

### Compare inventory exports directly

Open **Compare** after adding two or more inventory exports. When folder comparison is available, choose **Compare inventories** there. An active Explorer selection limits the choices. Choose the baseline and comparison reports, then select a check. Swap the order to reverse direction. Changing either report clears the previous result. Owner and storage tier comparisons appear when both reports supply those fields. Matching path and size alone cannot establish identical content.

### Compare the source and destination

**Compare file selections.** Add files in two separate picks. Open Assessments, select the source group and choose Compare with. Review up to 500 files combined by relative path or visible filename and checked content. Individual file picks are partial and cannot establish that a whole folder was copied. Compare also retains its folder and subfolder controls.

**Ask about a comparison.** Filter the results, then choose source, destination or both sides. Ask uses the matching files across all pages. Choose Back to comparison to return to the same filtered results.

**Printable comparison report.** Open Save this comparison and choose Save printable report. Open the downloaded HTML offline to review or print all pages of the filtered results. It includes filenames and paths, so check it before sharing. Keep the JSON file for machine-readable details.

**Check the destination after copying.** In a copy plan, choose **Check this plan against a destination listing** and select a complete CSV or TSV. Match custom columns when prompted. Use one location at a time. Folder totals are counted separately and excluded from file comparisons. Resolve duplicate paths, unknown entry types or invalid file sizes before comparing. Expand **Evidence** on a matched path to inspect the selected source columns. Listing rows start at 1 after the header. Record numbers include it. Matching sizes do not establish content equality.

**Review linked matches.** A copied file can match even when it points to something missing or different. In an all-wave destination check, choose **Review linked matches** to see these files once each. Follow **Trace** to a nearest exception and **Open mention** to verify each link. The original status stays unchanged. A listing checks paths and sizes only. References suggest what to test before switching systems. They do not establish that an application will break.

When checking copied files against a destination folder, **Retry unreadable files** repeats only failed reads for the same selection. Earlier byte comparisons remain in the report. After changes, use **Check again after repairs** and select the same destination. Open any change count to see the files, filter by wave or save both outcomes in the detailed report. Choose **Ask about** to investigate all source files in the displayed group across pages, within the selected wave. A matching folder name cannot verify the same physical location.

**Check a destination report.** Select two complete inventories in Explorer and investigate the selection. Choose **Check a destination report**, confirm which export is the source, then select a bucket on each side where applicable. Enter the exact folder prefixes, for example `Finance/` and `Archive/Finance/`. GENOME compares the remaining paths and logical sizes. Open the original records on either side. An absent entry may reflect export coverage. Matching names and sizes do not verify file contents.

**Compare checksums in two reports.** Select two complete CSV or TSV inventories in Explorer, choose **Investigate selection**, then **Check a destination report**. Confirm source and destination before comparing. For files with the same relative path and size, filter by reported checksum agreement, differences or unavailable comparisons. Use full-file hexadecimal SHA-256 or SHA-512 columns. A difference in either comparable algorithm flags the row for review. Open both records to check the evidence. GENOME compares reports locally without reading the underlying files or verifying permissions.

## Find a use for AI

Open **How to judge this opportunity** in AI Studio to compare a candidate with a simpler method. Ask can flag denials and tentative dates in supported timeline questions before calculating elapsed days. Compare object listings to see which paths account for the largest share of increases or decreases. A missing key alone does not prove deletion.

Run a ticket trial in **AI Pilot Lab**, then enter your financial assumptions in **AI Business Case**. Expand **Test cost and review limits** to see which changes in review time, workload or fees would erase the estimated benefit. Each limit changes one input at a time. GENOME withholds these limits if the model introduces more routing errors than it corrects. Labor capacity does not guarantee cash savings.

In personal Ask, try **How could I use AI with these files?** GENOME matches local text and references to potential uses, ranks them by files passing each screening, and shows evidence, review steps and a way to measure results. The suggestions use local rules. They do not train a model or grant permission to use the data.

In Explorer, select files and choose **Explore AI uses**. Review the suggested business outcome and open a matching passage. The suggestions use local patterns in available text and links. They can miss relevant material. Confirm permissions, authority and sensitive content with the owner before using a document.

Choose **Screen for this use** to isolate matching files. Duplicate and conflict checks still include the original selection. Open a passage to see why it matched. **All AI uses** restores the wider view, keeping reviewed picks. Clear picks before starting another pilot. Inspect held files and select individual candidates only after review. Screening gives no permission to train or deploy a model. In **Compare pilot results**, enter manual and assisted totals for the same tasks, including human review time. The comparison stays in the current view and resets when the view is rebuilt.

Ask **How could I use AI with these files?** to explore possible uses. Review owner decisions and data issues before testing. For a trial, use the setup files to develop your approach and reserve the held-out files for evaluation. Screening does not grant permission or measure accuracy.

Open **Decision note for owners** to review and copy the proposed AI trial. File names and paths are excluded by default. Choose **Include file names and paths** only when recipients are authorized to see them.

In the guided demo, open **AI Business Case** and expand **Compare pilot results**. Enter totals for the same tasks, including human review. Open **Would this trial pay off?** to compare projected time value against monthly running costs and one-time setup. Compare your planned monthly task volume with the minimum to cover setup and 12 months of fixed running costs. GENOME also shows the highest monthly cost that would break even at that volume. This estimates the value of time saved, not cash savings. If more tasks had errors, GENOME withholds the payback estimate and year-one comparison. No prices or task volumes are assumed.

[AI Studio in the guided demo](https://este729z.github.io/genome-early-access/#ai) shows example proposals and their source records. In the fictional support example, the team can test internal search on 8,400 approved cases. It cannot train a model on them. Another 1,600 cases still need review.

## Connect a source

In **Connections**, choose **Files and folders**, **File inventory**, **Cloud storage** or **Remote source**. **Help me choose** filters providers by task. Provider names appear before alias matches. During inventory mapping, check unit warnings against the original records. ByteCount and ContentLength can describe whole bytes. Scaled storage units require a new export in logical bytes. Search by name or protocol and select a provider to compare requirements, evidence and available next steps. Temporary listing links retrieve metadata only. On HTTPS, the S3, Azure and Google Cloud Storage guides can open a separate reader for a temporary listing link. Review the names and sizes before importing. If the reader disconnects, reopen it or choose a saved JSON export. Direct account sign-in requires GENOME Desktop.

**Choose how to access your data.** [Connections](https://este729z.github.io/genome-early-access/#connections) separates mounted folders, synced files and saved object listings from **Live setup** in GENOME Desktop. For a direct, read-only Amazon S3, Azure Blob or Google Cloud Storage listing, use a temporary access link in the separate reader. Select Live setup and a provider to open its configuration in your running desktop app. Keep credentials out of the workspace, search and Ask.

**Read the source and target columns separately.** A saved inventory describes a snapshot. Comparing a destination listing writes nothing. On HTTPS, **Read signed listing** opens an isolated reader for listing metadata only. A guide does not test access. **Copy to a folder** opens Data Mobility for separate selection and approval. A mounted or synced target must appear as a writable folder in the browser picker. Verification covers that folder only. Your system may share or sync the copy onward. The browser cannot queue managed transfers.

[Open Connections](https://este729z.github.io/genome-early-access/#connections) and search by product, vendor or protocol. For example, try **Isilon**, **AWS**, **MinIO**, **NetApp** or **CIFS**. These are source guides. The browser has no remote account sign-in, live bucket discovery or remote server assessment. It can analyze local exports and files your operating system already makes available.

- **Link a folder for refresh** appears when the browser offers read-only directory access. Approve one local, mounted or synced folder with up to 1,500 files. **Refresh** compares paths, sizes and last-modified dates. A missing path does not prove deletion. A failed or stopped scan keeps the last complete reading. The link lives in this tab only. **Forget folder** discards the link but leaves already imported files in the workspace. Manage any browser-level permissions in site settings.
- **Add files for content analysis** rechecks the folder, then opens the files in the existing workspace. This can cause your sync client to retrieve online-only files. Refreshing a link does not replace previously imported evidence. If a listing changes during setup, review it first.
- **Use this browser** to open authorized files, mounted or synchronized folders, or CSV/TSV inventories with Path and Bytes. **Selections in this tab** shows selections in this tab, logical size and how much text was readable. Select **Check files** on a multi-file selection to filter by path or isolate files without full text. Open a row to inspect its evidence. **Investigate** starts Ask within that selection. Reopening the page requires selecting your files again.
- **[Dell PowerScale / OneFS](https://este729z.github.io/genome-early-access/#connections-powerscale)** offers the share, inventory and simulated example alongside desktop setup. Expand **Advanced configuration** to compare acquisition methods.
- **Set up in GENOME Desktop** to sign in to a storage service. Open your installed GENOME app first. Match the port number shown in the app (18082 or 8080) and choose **Open setup**. For another installation, use **Manual setup path → Copy setup path** and append that path to the address of your own GENOME app. The link carries only the source type. Enter the server address and sign-in details only in your trusted desktop app, then choose the folder you have permission to read. The public website cannot test your server or read your desktop connections.

[![GENOME Connections gallery with local, network and object storage options](images/workspace-connections.jpg)](https://este729z.github.io/genome-early-access/#connections)

For connected storage, [download GENOME](README.md#desktop-availability), open **Connections** in the installed application and choose the source type. Use only authorized, read-only access. Start with one folder or a few records. Test access and run an assessment to scan that selection. Open a finding and check it against the original record.

- **Files and folders** — select the specific folder you want to explore. A synced folder represents its local contents.
- **Network storage** — select Dell PowerScale / OneFS, SMB or NFS as appropriate. Confirm the server, share or export and the permitted folder.
- **SFTP** — choose SFTP folder. Verify the SSH host key with the server owner before entering read-only credentials. For SSHFS or an existing mount, choose Already mounted folder only if GENOME can access the path.
- **Object storage** — choose S3 bucket for Amazon S3, MinIO or ObjectScale, Azure Blob Storage for containers, or Google Cloud Storage bucket with a read-only HMAC key. Limit the scope to an appropriate bucket, container or prefix.
- **Cloud drives** — select Google Drive, OneDrive or SharePoint. Provider setup and administrator consent may be needed. Confirm the intended account and folder.
- **Databases and APIs** — use a read-only PostgreSQL view or an authorized HTTPS records endpoint. For offline tabular work, select CSV or JSON files directly in the browser.
- **Collector metadata ZIP** — import an authorized listing without a live connection. Only the metadata in that export is available. To search document contents, select the original files or connect to their source.

Never enter infrastructure credentials on the public demo page. Provider configuration and available access vary by environment.

# Start with a finding

Northstar Systems is a fictional company. Sentinel is a fictional engineering project in the demo workspace. All sources and figures are simulated. Browser answers use prepared records and local calculations. No account, model download or connection to your files is needed.

In the [sample dashboard](https://este729z.github.io/genome-early-access/#home), select a department and growth period. Rank sources by utilization, growth, least free space or shortest estimated time to limit. Change the target in **Plan extra capacity** to update the dashboard meters. When a source crosses that percentage of its current quota, expand the summary below the totals to inspect the readings and open the source. These comparisons use current quotas. They do not establish past policy violations. Select a row to inspect the source.

**Find what accounts for most storage.** In the demo storage breakdown or your own Composition chart, choose **Concentration**. Read down to the 80% marker to see how many displayed groups account for most of the selected total. Each row adds one group's contribution. Choose it to investigate. In your own dashboard, choose **Show files** to see the matching records and open a file. Grouped categories such as Remaining groups count as one row. In file-count mode the shares refer to files, not bytes.

**Read the donut chart.** Hover over a segment or use Tab to focus its legend entry. **Preview** shows that group’s amount and share of the total. Move away or tab out to see the total again. In the sample, select a department to filter both charts.

**Jump to evidence in a demo report.** Open **Reports** and choose an investigation under **In this report**. Saving findings in **Notebook** narrows the report to those investigations. In the demo Notebook, expand **supporting records** beneath a finding to see its sources. The contents list appears when the report has more than one investigation.

**Arrange Analytics.** Use **Stack charts** on a wide screen to give each plot a full row. **Side by side** brings the charts back together. Filters and selected data stay in place. Small screens stack the charts automatically.

**Change the dashboard.** In the sample, compare storage over time as stacked areas, individual lines, a snapshot heatmap or **Growth %**. Growth compares each department or source with its own July or August reading. Select a row to open the contributing records for that period. A zero starting value has no percentage. Select a heatmap cell or a point on a line to see usage on that date, the monthly change and the source records behind it. The first snapshot compares forward to the next month. Select a legend label to filter by department or open a source. Hover over a series or focus its label to highlight the matching group in both sample charts. In either workspace, switch composition between donut, pie, bars and heatmap. Use **Expand** for a wider panel and **Restore** to return. The buttons below a chart select the same groups as its segments. Search coverage and largest files have independent view controls. Largest-file shares use only the displayed leaders. Personal charts use the current selection and do not invent historical data.

**Reading storage charts.** In the demo, the trend legend pairs the latest size with its change since the selected month. The composition legend shows each category’s size and share of the chart total. Select a department to see its sources.

Composition bar lengths use the same total as the percentages, so a half-width bar represents half of the plotted storage or file count.

**Storage overview.** In the demo, compare snapshots and check the fullest source. Expand the change summary below the metrics to see how each source contributed within the selected department and period. The 80% marker is a reference for planning. In your own dashboard, select a storage concentration threshold to inspect the largest files that reach it. These are logical file sizes, not estimates of recoverable space. Equal sizes use selection order. Your files stay in the tab.

On demo Home, expand **Next step and evidence** to open each supporting record, including the access report and its policy for shared benefits files. In personal Analytics, **Review largest first** opens files with limited search coverage, including previews, filename-only entries and unreadable files. The size shown is the logical size of these files.

### Forecast capacity in the sample dashboard

**[Open the interactive tour](https://este729z.github.io/genome-early-access/#demo)**. Select a department, then compare **Since July** and **Since August**. Under **Which sources could fill up?**, choose a time horizon. The scenario extends the average monthly change from the selected baseline to September, with usage floored at zero. Each source has its own limit. A source exactly at its limit counts as full and contributes zero excess. Space on one system cannot offset another system’s shortfall in this calculation. Open any row to inspect its source. Expand **Compare growth periods** to see which warnings change when the estimate uses August instead of July. In Ask, follow a capacity estimate with `Compare growth periods`, then `Who owns them?` or `What could be affected?` to review sources reaching their limits in either estimate.

Under **Which sources could fill up?**, choose a forecast month and expand **Plan extra capacity**. Select 80% to leave at least 20% free on each source at that month, or 100% to cover projected usage without a reserve. GENOME divides projected usage by the target fraction, subtracts the current capacity, rounds each positive requirement up to 0.1 TB and adds the results. Free space on other sources does not offset a shortfall. These estimates assume the selected pace continues and do not provision storage.

On the [sample dashboard](https://este729z.github.io/genome-early-access/#analytics), choose **Lines** and select a point or choose **Heatmap** and select a cell to inspect the sources behind that date. The vertical scale shows storage in TB. Use **Growth %** to compare relative changes.

In the sample dashboard, expand **Compare growth periods** to see how each source’s capacity warning changes with the growth assumption. Ask can compare the same estimates and identify who owns affected sources.

In the sample, expand **Which sources are filling fastest?** to compare how full each source is with how quickly it is using its own capacity. Select a point or source row to inspect the readings, then change the date range or forecast horizon to see how the projection changes.

[Explore the design archive by folder](https://este729z.github.io/genome-early-access/#folders-top-0-2). Select a period and a folder to see its contribution to the change. **Trace dependency** appears only for a documented application link. Open the record behind the connection, inspect the output location or ask about the selected period. Internal allocations do not imply cash savings.

[Trace the PowerScale design archive](https://este729z.github.io/genome-early-access/#atlas-0). Select a directory to check the measurements, follow the test runner into the Engineering vault or inspect the planning rate. These fictional allocations are separate from actual storage bills.

Choose **Investigate this estimate in Ask**. The answer keeps the same department, baseline and time horizon. Highlighting one source leaves the full department in the estimate. Use Back to return to the chart and its filters. Open **Calculation** for the monthly rate or select a source to check its original measurements. **Who owns them?** and **What could be affected?** focus on sources that could reach their limits. Changing the number of months recalculates the full original selection, including systems that still had space in the previous scenario. The estimate assumes unchanged allocations. A documented connection alone cannot establish an outage.

Open **Solutions → Examples → Business dependencies** to investigate the order file. Choose **Simulate business impact** in the same menu for its data flow. Use **View source records** to inspect the evidence, then press Escape to close it.

Choose **All 10 investigations**, select a business question, then open a supporting record. In **Atlas**, choose a relationship to see its evidence. Switch to [Trace data flow](https://este729z.github.io/genome-early-access/#atlas-3-impact) to follow the simulated 02:00 UTC order export into the 03:00 Dispatch read. Select a step to open its supporting record. The proposed bucket move appears separately because a proposal is not a running job. Use **Center on** to change the focus. Missing links only mean these sample records do not document a connection. In **Ask**, try “Compare NFS and SMB” and then “Who owns them?”

### Reconstruct Sentinel

Open [Controller release](https://este729z.github.io/genome-early-access/#case-3) under **Investigations** and choose [Reconstruct Sentinel](https://este729z.github.io/genome-early-access/#sentinel). The project opens in the same workspace. Use **Controller release** above the title to return to the investigation.

- Compare all three trials in **Project brief**. Open **Test record** or **Requirement** in Overview to inspect the exact revision, owner and source location.
- Filter the 12 simulated files in **Records**, follow eight relationships in **Data Atlas** or review the release and approval findings in **Priorities**.
- In the project, **Ask GENOME** answers five guided questions using prepared records. **AI readiness** lets you export a JSON manifest of the eligible sample records you select.
- The sidebar continues to navigate the whole demo. Your own files stay separate in **My workspace**. The project works offline once GENOME has saved its offline copy.

## Desktop preview guide

[Choose an installer](README.md#desktop-availability) for Ubuntu 24.04 Desktop, Windows or Apple Silicon. Open [Get GENOME](https://este729z.github.io/genome-early-access/#download) and choose your system. The installer is small. On first use, GENOME downloads the runtime and local AI models. Choose **Adjust speed** on a platform card to estimate the transfer at your connection speed in Mbps. The estimate assumes a steady rate. Installation, startup and AI preparation take additional time.

**Check the installer without a terminal (optional).** Drop the downloaded installer on its platform card or expand **Check installer and view terms** and choose the file. The browser checks the file size and a digital fingerprint (SHA-256) against the published download. It doesn’t upload the file, run it or add it to your workspace. A match confirms the download is unchanged. It does not verify the publisher’s identity. Keep your system’s protections enabled.

If the file matches another platform, confirm your processor before downloading again. For an incomplete or changed file, wait for the download to finish or use the official link to get a fresh copy. If the check is unavailable, try a current browser over HTTPS. Older packages may differ from the current download. Their checksums remain with their original releases.

From a connection guide choose **Get desktop** to keep the provider selected. Start GENOME and sign in. Choose **Open setup** for your running app’s port (18082 or 8080). If neither matches, use Connections inside GENOME. This link carries the connection type only. Select your files again on desktop.

> **Stop** if a file is reported as malware, damaged, altered or blocked by policy. Do not override those alerts. An unrecognized publisher is a different warning. Continue only for a verified official download on a device where installation is permitted.

### Ubuntu 24.04 Desktop

- Ubuntu 24.04 Desktop [x64](https://github.com/este729z/genome-early-access/releases/download/early-access-ubuntu-x64-1/GENOME-Ubuntu-x64.deb) · 2026-12-20 · 3.87 MB installer · 4.91 GB first launch · [Checksums](https://github.com/este729z/genome-early-access/releases/download/early-access-ubuntu-x64-1/SHA256SUMS.txt)
- Ubuntu 24.04 Desktop [ARM64](https://github.com/este729z/genome-early-access/releases/download/early-access-ubuntu-arm64-1/GENOME-Ubuntu-ARM64.deb) · 2026-12-20 · 3.60 MB installer · 4.89 GB first launch · [Checksums](https://github.com/este729z/genome-early-access/releases/download/early-access-ubuntu-arm64-1/SHA256SUMS.txt)

[Get desktop](https://este729z.github.io/genome-early-access/#download) lists Windows, macOS and Ubuntu installers with verification links. Ubuntu release 1 (20 December 2026) downloads about 4.9 GB on first launch, roughly seven minutes of transfer at 100 Mbps before extraction and AI startup. Keep room for the download, assembled archive, unpacked files and 2 GiB reserve. Restore connectivity or free space and choose **Retry GENOME** to reuse completed downloads.

Use **Settings → System → About** to check the processor. Choose [x64 for Intel or AMD](https://github.com/este729z/genome-early-access/releases/download/early-access-ubuntu-x64-1/GENOME-Ubuntu-x64.deb) or [ARM64 for Arm](https://github.com/este729z/genome-early-access/releases/download/early-access-ubuntu-arm64-1/GENOME-Ubuntu-ARM64.deb).

1. In Downloads, open the .deb with **App Center** or **Software Install**.
2. Choose **Install**. Review Ubuntu’s prompt. A managed computer may require administrator approval.
3. Open **GENOME** from Applications. Leave your connection active for the first launch. GENOME downloads and verifies about 4.9 GB of runtime and model files automatically. You do not need to assemble the .bin files.

These Ubuntu packages are unsigned and remain [evaluation only](EVALUATION-LICENSE.md). If you want to verify the installer separately, compare its SHA-256 with the [x64 release](https://github.com/este729z/genome-early-access/releases/tag/early-access-ubuntu-x64-1) or [ARM64 release](https://github.com/este729z/genome-early-access/releases/tag/early-access-ubuntu-arm64-1). A matching checksum confirms file integrity, not publisher identity. The releases also include the evaluation license, third-party notices and corresponding sources.

### macOS and Windows

These are evaluation previews. The launchers and packaged inputs passed automated checks. Full first launch of the virtual environment remains unverified. Keep security protections enabled. If blocked, [use the browser edition](https://este729z.github.io/genome-early-access/#mine).

- macOS · Apple Silicon · **[Download Apple Silicon .dmg](https://github.com/este729z/genome-early-access/releases/download/early-access-macos-arm64-2/GENOME-macOS-AppleSilicon.dmg)** · 3.50 MB installer · 5.40 GiB download · **17.46 GiB free for setup** · [Checksums and notices](https://github.com/este729z/genome-early-access/releases/tag/early-access-macos-arm64-2)
- Windows · x64 · **[Download x64 .exe](https://github.com/este729z/genome-early-access/releases/download/early-access-windows-x64-2/GENOME-Windows-x64.exe)** · 7.05 MB installer · 5.15 GiB download · **12.89 GiB free for preparation** · [Checksums and notices](https://github.com/este729z/genome-early-access/releases/tag/early-access-windows-x64-2)
- Windows · ARM64 · **[Download ARM64 .exe](https://github.com/este729z/genome-early-access/releases/download/early-access-windows-arm64-2/GENOME-Windows-ARM64.exe)** · 6.42 MB installer · 5.18 GiB download · **12.97 GiB free for preparation** · [Checksums and notices](https://github.com/este729z/genome-early-access/releases/tag/early-access-windows-arm64-2)

**Release 2 setup** installs the app, database and all local AI models. By default, setup removes temporary downloads after verification. Choose **Keep an offline repair copy** to save a verified archive for future repairs. This choice never removes a model or disables a feature. Existing recovery copies and saved work stay in place.

**Mac storage** · Setup requires 17.46 GiB free by default, including a 12 GiB reserve for preparing the private engine. Keeping the extra archive requires 22.86 GiB free. For local search and Data Atlas you can also [open the browser workspace](https://este729z.github.io/genome-early-access/#mine) without downloading the desktop components.

**Windows storage** · The initial check includes temporary files for WSL and Ubuntu. Windows, WSL and the private Linux workspace need additional space and check again during installation. On both platforms, final disk use varies with your workspace and data.

**Verify a download** by comparing its SHA-256 with the value in the release’s checksums and notices. The new launchers use the same verified runtime and model files as release 1. Setup retrieves them automatically.

**macOS** · Check Apple menu → About This Mac for an M-series chip and macOS 13 or later. Open the DMG, drag GENOME to Applications and open it there. The preview is ad hoc signed, without Developer ID signing or notarization. Intel Macs use the browser edition.

**Windows** · Check Settings → System → About → System type. Choose x64 for Intel or AMD and ARM64 for Arm. Open the matching unsigned installer. Virtualization and WSL 2.6.3 or later are required. Setup downloads WSL from Microsoft and Ubuntu from Canonical if needed. If prompted to restart, restart normally and reopen the same installer. Launch GENOME from Start. The isolated workspace may be called GENOME Development.

## First launch and recovery

1. Explore the bundled sample before connecting a source. Local AI preparation may continue while you explore.
2. Choose a small folder you have permission to read. Grant access only to the intended location. Review the selected folder and analysis settings before starting.
3. Open a finding and compare it with the original passage. Check which files GENOME read and whether the dates still apply before acting on an answer.

If setup stops, check free disk space, your internet connection and access to the selected folder. Reopen the application and use its retry option if offered. If GENOME repeatedly reports that it cannot verify a download, stop and report the version and exact error message. Keep your workspace intact.

To remove the desktop app, use Applications on macOS, Installed apps on Windows or App Center on Ubuntu. Removing an app may leave local assessments and runtime data behind. Keep any saved workspace you still need. Do not manually remove database, virtual machine or source directories.

[Report an issue](https://github.com/este729z/genome-early-access/issues/new) with the platform, version and steps to reproduce. Omit secrets, private paths and personal data.
