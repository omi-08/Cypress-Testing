
class MoIdpPage {

  login() {
    cy.visit('https://omtest.miniorange.in/moas/login');
    cy.get('#username').type('om.shinde@xecurify.com');
    cy.get('#loginbutton').click();
    cy.get('#plaintextPassword').type('Os@9834817265');
    cy.get('#loginbutton').click();
    cy.get('[data-testid="greeting-message"]').should('contain.text', 'Get started in minutes');
  }

  createOAuthIdP() {
  cy.get('[data-testid="sidebar-identity-provider-link"]').click();
  //   cy.get('body', { timeout: 15000 }).then(($body) => {
  // if ($body.find('[data-testid="sidebar-identity-provider-link"]').length) {
  //   cy.get('[data-testid="sidebar-identity-provider-link"]').click();
  // } else {
  //   // fallback: look for alternative selector or wait longer
  //   cy.wait(5000);
  //   cy.get('[data-testid="sidebar-identity-provider-link"]', { timeout: 10000 }).click();
  // }


    cy.get('[data-testid="add-connection-button"]').click();
    cy.get('[data-testid="idp-type-select"]').select('OAuth/OpenID');
    cy.get('#searchIdpSource').type('OAuth');
    cy.get('[data-testid="oauth-provider-oauth-idp-card"]').click();
  //   cy.get('body', { timeout: 15000 }).then(($body) => {
  // if ($body.find('[data-testid="oauth-provider-oauth-idp-card"]').length) {
  //   cy.get('[data-testid="oauth-provider-oauth-idp-card"]').click({ force: true });
  // } else if ($body.find('[data-testid*="oauth"]').length) {
  //   cy.get('[data-testid*="oauth"]').first().click({ force: true });
  // } else {
  //   cy.contains('OAuth', { timeout: 10000 }).click({ force: true });
  // }

    // Wait until the page finishes loading all input fields
//cy.wait(4000);

// Try to locate the callback URL input with multiple possible selectors
// cy.get('body', { timeout: 10000 }).then(($body) => {
//   if ($body.find('[data-testid="oauthcallbackurl-input"]').length) {
//     cy.get('[data-testid="oauthcallbackurl-input"]').invoke('val').then((url) => {
//       cy.wrap(url).as('redirectURL');
//       cy.log('Copied Redirect URL:', url);
//     });
//   } else if ($body.find('input[id*="callback"], input[name*="callback"]').length) {
//     cy.get('input[id*="callback"], input[name*="callback"]').invoke('val').then((url) => {
//       cy.wrap(url).as('redirectURL');
//       cy.log('Copied Redirect URL:', url);
//     });
//   } else {
//     throw new Error('⚠️ Callback URL input field not found — please check selector!');
//   }
// });

    cy.wait(2000);
    cy.get('[data-testid="oauthcallbackurl-input"]')
      .invoke('val')
      .then((url) => {
        cy.wrap(url).as('redirectURL');
        cy.log('Captured Redirect URL:', url);
      });
    cy.get('[data-testid="profile-link"]').click();
    cy.get('[data-testid="signout-link"]').click();
  }

  fillOAuthDetails(clientId, clientSecret, authorizeEndpoint, tokenEndpoint, userInfoEndpoint) {
    cy.get('[data-testid="sidebar-identity-provider-link"]').click();
    cy.get('[data-testid="add-connection-button"]').click();
    cy.get('[data-testid="idp-type-select"]').select('OAuth/OpenID');
    cy.get('#searchIdpSource').type('OAuth');
    cy.get('[data-testid="oauth-provider-oauth-idp-card"]').click();
    cy.wait(2000);
    cy.get('[data-testid="clientid-input"]').type(clientId);
    cy.get('[data-testid="clientsecret-input"]').type(clientSecret);
    cy.get('[data-testid="authorizeendpoint-input"]').type(authorizeEndpoint);
    cy.get('[data-testid="tokenendpoint-input"]').type(tokenEndpoint);
    cy.get('[data-testid="userinfoendpoint-input"]').type(userInfoEndpoint);
    cy.get('[data-testid="scope-input"]').type('profile openid email');
    cy.get('[data-testid="save-button"]').click({ force: true });
    cy.wait(1000);
  }

  logout() {
    cy.get('[data-testid="profile-link"]').click({ force: true });
    cy.get('[data-testid="signout-link"]').click({ force: true });
  }
}

export default MoIdpPage;
