# YBR Staff Forms & Approvals

A forms and approvals app for school staff. It runs on Microsoft 365 and needs no extra licences.

Three logins:

- **Staff** enter their name and campus, fill in a form, submit it for review, and follow it under "My forms".
- **Campus managers** (YP, YS, BRP, BRS, ELC) see only their own campus's forms. They approve, reject, ask for more information or comment. A YS form goes only to the YS manager.
- **ICT admin** sees and can approve requests from all five campuses, but doesn't submit forms. They also filter, export to CSV, reassign approvals, build forms, set approval routes and manage people.

Approval emails go out automatically, and every action is recorded in the form's history.

Data is stored in SharePoint lists in the school's own tenant, through Microsoft Graph. Sign-in uses Microsoft Entra ID. The app is a single static page, hosted free on Azure Static Web Apps.

**Try it:** open `index.html` with `config.js` left empty. It runs as a preview with sample data, starting on a sign-in page with the three logins.

**Test mode (now live):** with only `clientId` and `tenantId` filled in `config.js`, staff sign in with their Microsoft account and approval emails are sent through Microsoft 365. Forms are saved in each person's browser only, so a manager only sees forms submitted on the same computer. Add `siteUrl` to store everything centrally in SharePoint.

**Set it up:** see [SETUP.md](SETUP.md).
