import { IDPIntegrationPage } from "../pages/Miniorange/IDPIntegrationPage";

const idp = new IDPIntegrationPage();

Cypress.on("uncaught:exception", (err) => {
  if (
    err.message.includes("Clipboard") ||
    err.message.includes("intlTelInput")
  ) {
    return false;
  }
});

describe("MiniOrange ↔ WordPress IDP Integration Flow", () => {
  before(function () {
    cy.fixture("idpData").then((data) => {
      this.data = data;
    });
  });

  it("Completes full IDP integration", function () {
    // Step 1: Login to MiniOrange
    idp.loginToMiniOrange(this.data.moUsername, this.data.moPassword);

    // Step 2: Create IDP & copy redirect URL
    idp.createIDPConnection();

    // Step 3: Create WP App using copied URL
    cy.get("@copiedURL").then((url) => {
      idp.createWPApp(url, this.data.wpUser, this.data.wpPass);
    });

    // Step 4: Create User
    idp.createUser(this.data.userEmail, this.data.userFname, this.data.userLname, this.data.userPassword);

    // Step 5: Create Group
    idp.createGroup(this.data.groupName);

    // Step 6: Create JWT App
    idp.createJWTApp(this.data.appName);

    cy.log("🎉 MiniOrange ↔ WordPress integration completed successfully");
  });
});
