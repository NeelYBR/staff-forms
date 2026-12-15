# YBR Staff Forms: Microsoft 365 setup

Staff Forms is a small website. Staff sign in with their school Microsoft account. Forms, approvals and settings are kept in three lists on a SharePoint site you choose. There is no server or database to run, and the data stays in the school's Microsoft 365 tenant.

Doing it for the first time takes about 45–60 minutes. You need:

- Someone who can **register apps in Microsoft Entra** and grant admin consent.
- An **Azure subscription** for the free Static Web Apps hosting.
- **Owner** access to the SharePoint site that will hold the lists.

What's in this repository:

| File | What it is |
|---|---|
| `index.html` | The app |
| `config.js` | The settings you fill in (step 4) |
| `msal-browser.min.js` | Microsoft's sign-in library (v4.30.0), included so nothing loads from elsewhere |
| `staticwebapp.config.json` | Settings for Azure Static Web Apps |

If `config.js` is left empty, the app opens as a **preview** with sample data, so you can try it before setting anything up. The preview starts on a sign-in page with the three logins: staff, campus manager and ICT admin. It keeps its data in your browser only and sends no emails.

---

## 1. How people get their login

Everyone signs in with their school Microsoft account. The app then decides which of three logins they get:

| Login | Who | What they can do |
|---|---|---|
| **Staff** | Everyone not listed below | Fill in forms (their name and campus are asked on each form) and follow their own forms |
| **Campus manager** | People you add as *Campus manager* for YP, YS, BRP, BRS or ELC | See all forms from their campus; approve, reject, ask for more information or comment |
| **ICT admin** | People you add as *Admin* | See and approve requests from all five campuses, change forms and approval routes, manage people. They don't submit forms. |

A form goes to the manager of the **campus chosen on the form**: YS forms go only to the YS manager, YP forms only to the YP manager, and so on. If a campus has two managers, either one can approve. Both get the email.

## 2. Choose the SharePoint site

1. Create a site for this, for example **Staff Forms** (`https://yourschool.sharepoint.com/sites/StaffForms`). Using its own site keeps the permissions simple.
2. Give **all staff Edit (Member) access**. Staff can't submit forms without it. Adding an all-staff Microsoft 365 group as Members is easiest.

## 3. Create the website in Azure (free)

1. Go to **portal.azure.com** → **Create a resource** → **Static Web App** → **Create**.
2. Fill in:
   - **Plan type:** Free
   - **Name:** for example `ybr-staff-forms`
   - **Region:** any (it only hosts the web page; no form data is stored there)
   - **Deployment source:** **GitHub**. Sign in, then pick this repository and the `main` branch.
   - **Build presets:** Custom. **App location:** `/`. **Output location:** leave empty.
3. Click **Review + create** → **Create**. Azure adds a GitHub Action to the repository, and the site redeploys every time the repository changes.
4. Copy the site's **URL**, for example `https://lively-sea-0a1b2c3d4.azurestaticapps.net`.

## 4. Register the app in Microsoft Entra

1. **entra.microsoft.com** → **Identity** → **Applications** → **App registrations** → **New registration**.
2. Fill in:
   - **Name:** Staff Forms
   - **Supported account types:** Accounts in this organizational directory only
   - **Redirect URI:** platform **Single-page application (SPA)**, and the website URL from step 3 **with a slash on the end**
3. Click **Register**. Copy the **Application (client) ID** and the **Directory (tenant) ID**.
4. **API permissions** → **Add a permission** → **Microsoft Graph** → **Delegated permissions**. Add:

   | Permission | Why |
   |---|---|
   | `User.Read` | Sign in and read your own profile |
   | `User.Read.All` | Look up people's names (and line managers, if a form's route uses them) |
   | `Sites.ReadWrite.All` | Read and save forms in the SharePoint lists |
   | `Sites.Manage.All` | Used once, to create the lists in step 6 |
   | `Mail.Send` | Send approval emails from the signed-in person's mailbox |

5. Click **Grant admin consent for (your school)**. Every permission should show a green tick.

These are *delegated* permissions. The app can only do what the signed-in person is already allowed to do in SharePoint and Exchange.

## 5. Fill in config.js

Edit `config.js` in GitHub (pencil icon) and fill in:

```js
window.SF_CONFIG = {
  clientId: "the Application (client) ID",
  tenantId: "the Directory (tenant) ID",
  siteUrl:  "https://yourschool.sharepoint.com/sites/StaffForms",
  campusField: "officeLocation",
  departmentField: "department",
  sendEmail: true
};
```

Commit the change. The site redeploys by itself in a minute or two.

## 6. First sign-in: create the lists

1. Open the website and click **Sign in with Microsoft**, using an ICT account that **owns** the SharePoint site.
2. On **First-time setup**, click **Create the lists**. This adds:
   - `StaffFormSubmissions`: every form submitted, with its answers, approval route and full history
   - `StaffFormDefinitions`: the forms and their approval routes (six starter forms are added)
   - `StaffFormSettings`: campuses, roles and settings
3. You are now the first **Admin**.

## 7. Set it up in the app

As Admin, open **People & settings**:

- **Campuses:** YP, YS, BRP, BRS and ELC are already set up.
- **Roles:** Neel Lodhiya (neel.lodhiya@ybr.vic.edu.au) is already set as **Campus manager** for **YP**. Add Rabbi Green for **YS**, and the managers for BRP, BRS and ELC, the same way: role **Campus manager** and their campus. Add any other ICT admins with role **Admin** and campus **All**.

  | Role | Used for |
  |---|---|
  | Campus manager | Gets and approves every form from their campus |
  | Admin | ICT admin login: all campuses, forms, workflows, people |
  | Leadership | Optional read-only view of a campus's requests |
  | Fallback approver | Gets a form if its campus has no manager set yet |

  You can make up extra role names for special approvals, such as WHS Officer, and add them as a step in a form's route.

Then open **Forms & workflows** to change the starter forms or add your own:

- **Fields:** short or long text, choice, date, date and time, number, yes/no, or an attachment.
- **Approval route:** all six starter forms go to the **Campus manager**. You can add more steps: another role (for example WHS Officer), a named person, or the person's line manager from Entra ID. A step can run only when an answer matches, for example *only if Severity is High*.

## 8. Lock down the lists (strongly recommended)

Incident reports can hold sensitive student information. Out of the box, any site member could open the lists in SharePoint and read every item. To stop that:

1. Create a SharePoint group on the site called **Staff Forms approvers**. Add every campus manager, every other role holder from step 7, and ICT.
2. Open **StaffFormSubmissions** → **List settings** → **Permissions for this list** → **Stop inheriting permissions**:
   - Members (all staff): **Contribute**
   - Staff Forms approvers: **Design** (lets them see and update forms that other people submitted)
3. In the same list: **List settings** → **Advanced settings** → **Item-level permissions**:
   - **Read access:** Read items that were created by the user
   - **Create and Edit access:** Create items and edit items that were created by the user

   Teachers then see only their own forms, even directly in SharePoint. People with Design access still see everything.
4. **StaffFormDefinitions** and **StaffFormSettings**: stop inheriting, set Members to **Read** and keep ICT on **Full control**.
5. **Attachments** are saved to **Documents › StaffFormAttachments**. If forms will carry sensitive photos, stop inheriting on that folder too. Alternatively, remove the attachment fields from those forms.

## 9. Share the link

Send staff the URL, or add it as a website tab in a staff Teams channel. Approval emails contain a direct link to the form.

---

## Good to know

- **How approvals arrive:** when a form is submitted, the app emails the approver from the submitter's mailbox, with a link. Approvers can also open **To approve** at any time; the number on the tab shows what's waiting.
- **Absences:** an ICT admin can approve any campus's forms directly, or open a form under **All requests** and **Reassign** it to someone else. Both are recorded in the history.
- **Overdue forms:** the Dashboard flags anything waiting longer than the number of days set in settings (3 by default). The app has no server, so it can't send reminders on its own. To add automatic reminders, a Power Automate flow can read `StaffFormSubmissions` daily and email approvers whose items have **Status** = Pending. That uses only standard connectors.
- **Audit trail:** every action is written to the form's history inside the item. SharePoint also keeps version history for each item, showing who changed what and when, including any change made outside the app.
- **Reporting:** the Dashboard downloads a CSV for Excel. The list also has plain columns (Status, FormName, Campus, Department, SubmittedBy, SubmitterEmail, ApproverEmail, SubmittedOn), so it can be connected to **Power BI** or filtered in SharePoint.
- **Changing a form** only affects new submissions. Forms already submitted keep the route they started with.
- **Your own web address:** in the Static Web App, open **Custom domains** to use an address like `forms.ybr.vic.edu.au`. Add that address, with a slash on the end, as another **SPA redirect URI** in the Entra app registration.
- **Sign-in problems:**
  - **AADSTS50011, redirect URI mismatch:** the redirect URI in Entra must exactly match the website address, including `https://` and the slash on the end.
  - **"Need admin approval":** admin consent wasn't granted in step 4.5.
  - **"Your account doesn't have access":** the person isn't a member of the SharePoint site from step 2.
  - **Forms going to the fallback approver:** no Campus manager is set for that campus in People & settings.
