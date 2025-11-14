class MoUserAppPage {

  createUserAndApp() {
    // Navigate to User Management
    cy.get('[href="/moas/admin/customer/enduseradminlist"]').click({ force: true });
    cy.get('#button2').click();
    cy.get('#primaryEmail').type('nehaa@gmail.com');
    cy.get('#fname').type('Neha');
    cy.get('#lname').type('Jadhav');
    cy.get('[type="password"]').type('nehaa123');
    cy.get('#save').click();

    //group creation
    cy.get('[href="/moas/admin/customer/getgroups"]').click({ force: true });
    cy.get('[href="creategroup"]').click();
    cy.get('#groupName').type('Testing');
    cy.get('#save').click();
    cy.wait(2000);



    // Create App
    cy.get('[href="/moas/admin/customer/apps"]').click();
    cy.get('[data-testid="add-app-button"]').click();
    cy.get('#selectAppType').select('JWT', { force: true });
    cy.get('[data-testid="jwt-app-jwt-featured-app-card"]').click();
    cy.get('[data-testid="appname-input"]').type('JWT_APPLICATION2');
    cy.get('[data-testid="redirecturls-field"]').type('https://www.jwt.io/');
    cy.get('[data-testid="save-button"]').click();
    cy.get('#add-policy-button').click();
    cy.get('#react-select-2-input').type('jwt{enter}', { force: true });
    cy.get('[data-testid="submit-policy-button"]').click({ force: true });
    cy.get('[data-testid="login_options-tab"]').click();
    cy.get('[data-testid="identitysource.displayname-dropdown"]').select('OAuth Provider', { force: true });
    cy.get('[data-testid="endpoints-tab"]').click();

    cy.wait(1000);
  }
}

export default MoUserAppPage;