# YBR Staff Forms & Approvals

A forms and approvals app for school staff. It runs on Microsoft 365 and needs no extra licences.

- **Teachers** fill in forms such as incident reports, WHS hazards, excursion checklists, staff declarations, and IT or facilities requests. They then track where each form is up to.
- **Line managers** are found automatically from Microsoft Entra ID. They get an email, then approve, reject, ask for more information or comment.
- **Multi-step routes** suit forms that need more than one approval. One example: line manager, then Campus Principal only when severity is High.
- **Leadership** see a dashboard for their campus.
- **Admins** see every campus. They can filter, export to CSV, reassign approvals, build forms, set approval routes and manage roles.

Data is stored in SharePoint lists in the school's own tenant, through Microsoft Graph. Sign-in uses Microsoft Entra ID. The app is a single static page, hosted free on Azure Static Web Apps.

**Try it:** open `index.html` with `config.js` left empty. It runs as a preview with sample data, and the "viewing as" menu switches between roles.

**Set it up:** see [SETUP.md](SETUP.md).
