# GENOME usage rights and privacy

Copyright © 2026 Estifanos Zerai-Misgun. All rights reserved.

**Browser edition** · Free for personal use and internal evaluation. Business production use requires a separate agreement. [Read the license](GENOME-LICENSE.md).

**[Desktop installers](README.md#desktop-availability)** for macOS and Windows (release 2) and Ubuntu (release 1) use the [Early Access Evaluation License](EVALUATION-LICENSE.md). They are for evaluation only. Share the official links to the installers.

The browser runs a production build on your device. Its scripts can be inspected by anyone using the site. The [GENOME license](GENOME-LICENSE.md) applies to the proprietary application. Third-party components retain their own licenses.

## Browser workspaces

The guided demo uses fictional records, prepared responses and local calculations. My workspace starts empty. GENOME reads only the files you select, processes them locally and does not send their contents or your search terms to a server. Standard suggestions use text and filename patterns. Optional on-device interpretation is off by default. When enabled and requested, a compatible model already on this device can interpret your question. Table calculations can include column names and types in the model input. Preview and search coverage vary by format. Verify potential matches in the original documents.

**Optional folder copies.** In My workspace, Data Mobility can write a new folder after you choose both folders and authorize a reviewed copy. The local worker reads the selection and verifies the destination. Your operating system or sync software may send copies to another system. Closing the page or clearing the workspace leaves copies and incomplete output on disk. GENOME does not store folder handles for reuse after closing the page.

Reload or clear the workspace to discard the selection. An optional reminder saved to your device includes the search and filters you chose. Keep it private. GitHub hosts the site and the reader modules and receives ordinary web requests. Feedback submitted to GitHub Issues is public.

### Optional online storage readers

Only use temporary signed links in the separate Amazon S3, Azure Blob or Google Cloud Storage reader. The reader sends the request directly from your browser to the reviewed provider after confirmation. The provider receives the signed URL, your network address and the site origin. Azure also receives any prefix you enter. Network diagnostics may record the URL. Treat the link as a secret and decline browser offers to save it.

The reader processes listing metadata locally. It does not request object contents. **Review in GENOME** passes names, sizes and source scope to the original workspace tab without the access URL. **Save** creates a local listing that may reveal sensitive names. Protect any saved copy. The reader requires a network connection.

## Desktop application

Desktop screenshots show a separate bundled sample. Desktop packages and runtime components are distributed through the linked releases. Check each release for supported hardware, package sizes, integrity values and third-party notices. Third-party licenses continue to govern their respective components.

Installed GENOME stores assessment results and workspace information locally, including evidence that may contain sensitive text. Local inference uses installed models. Initial provisioning contacts download hosts. Remote connections, account sign-in, renewal and any configured external processing can involve network requests to the selected providers. Check the source scope and provider settings before connecting. Keep private evidence, reports and exported files in an appropriate location.

## Browser PDF reader

The personal workspace includes unmodified PDF.js 6.5.438 distribution modules (copyright 2024 Mozilla Foundation), distributed under the [Apache License, Version 2.0](docs/pdfjs/LICENSE). [Upstream package](https://www.npmjs.com/package/pdfjs-dist/v/6.5.438). The reader runs in the browser. No third-party document service is used.

