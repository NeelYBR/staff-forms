// Fill these in after the one-time setup (see SETUP.md). Leave clientId blank to open the preview with sample data.
window.SF_CONFIG = {
  clientId: "",   // Application (client) ID from Microsoft Entra
  tenantId: "",   // Directory (tenant) ID from Microsoft Entra
  siteUrl:  "",   // SharePoint site that will hold the lists, e.g. https://yourschool.sharepoint.com/sites/StaffForms

  // Optional. Which Entra ID profile fields hold each person's campus and department.
  campusField: "officeLocation",
  departmentField: "department",

  // Optional. Set to false to stop the app sending approval emails from the signer's mailbox.
  sendEmail: true
};
