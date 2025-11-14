class WpIdpPage {

  createClientApp(redirectURL) {
    cy.origin('https://dev-oauthservers.pantheonsite.io/', { args: { redirectURL } }, ({ redirectURL }) => {
      Cypress.on('uncaught:exception', () => false);

      cy.visit('/wp-admin/');
      cy.wait(4000);

      cy.get('#main-content .pds-button').click();
      cy.get('#user_login').type('om');
      cy.get('#user_pass').type('Passw0rd.');
      cy.get('#wp-submit').click();

      cy.get('[href="admin.php?page=mo_oauth_server_settings"]').click();
      cy.get('.mo_table_layout .button.button-primary.button-large').click();
      cy.get('#mo_oauth_custom_client_name').type('WordPress IDP');
      cy.get('[name="mo_oauth_client_redirect_url"]').type(redirectURL);
      cy.get('.mo_table_layout [value="Save Client"]').click();

      // Capture credentials
      cy.contains('.mo_table_layout h3', 'Clients List')
        .parent()
        .find('table.tableborder tr')
        .eq(1)
        .within(() => {
          cy.get('td').eq(1).invoke('text').then((clientId) => {
            cy.get('td').eq(2).invoke('text').then((clientSecret) => {
              Cypress.env('clientIdValue', clientId.trim());
              Cypress.env('clientSecretValue', clientSecret.trim());
            });
          });
        });

      // Capture endpoints
      cy.contains('.mo_table_layout td', 'Authorize Endpoint')
        .parent('tr').find('td').eq(1).invoke('text')
        .then((url) => Cypress.env('authorizeEndpoint', url.trim()));

      cy.contains('.mo_table_layout td', 'Access Token Endpoint')
        .parent('tr').find('td').eq(1).invoke('text')
        .then((url) => Cypress.env('accessTokenEndpoint', url.trim()));

      cy.contains('.mo_table_layout td', 'Get User Info Endpoint')
        .parent('tr').find('td').eq(1).invoke('text')
        .then((url) => Cypress.env('userInfoEndpoint', url.trim()));
    });
  }

  logout() {
    cy.origin('https://dev-oauthservers.pantheonsite.io', () => {
      cy.visit('/wp-login.php?action=logout', { failOnStatusCode: false });
      cy.clearCookies();
      cy.clearLocalStorage();
    });
  }
}

export default WpIdpPage;