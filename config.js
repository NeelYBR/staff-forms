// Fill these in after the one-time setup (see SETUP.md). Leave clientId blank to open the preview with sample data.
window.SF_CONFIG = {
  clientId: "46c9f1bf-954b-4f97-beee-5606467cd908",   // Application (client) ID from Microsoft Entra
  tenantId: "4b792b6f-9216-4926-918b-e06888a20a21",   // Directory (tenant) ID from Microsoft Entra
  siteUrl:  "https://yeshivahcentre.sharepoint.com/sites/YBRIntranet",   // SharePoint site that will hold the lists, e.g. https://yourschool.sharepoint.com/sites/StaffForms

  // Optional. Which Entra ID profile fields hold each person's campus and department.
  campusField: "officeLocation",
  departmentField: "department",

  // Optional. Set to false to stop the app sending approval emails from the signer's mailbox.
  sendEmail: true
};
