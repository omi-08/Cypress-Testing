/// <reference types="cypress" />

import MoIdpPage from '../pages/moIdpPage.js';
import WpIdpPage from '../pages/wpIdpPage.js';
import MoUserAppPage from '../pages/moUserAppPage.js';

const moIdp = new MoIdpPage();
const wpIdp = new WpIdpPage();
const userApp = new MoUserAppPage();

describe('MiniOrange ↔ WordPress Full Integration Flow (POM)', () => {
  
  before(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it('Complete OAuth configuration and user creation', () => {

    // Step 1️⃣: MiniOrange Login
    moIdp.login();

    // Step 2️⃣: Create OAuth IDP and capture Redirect URL
    moIdp.createOAuthIdP();

    // Step 3️⃣: WordPress Login + Client App Creation
    cy.get('@redirectURL').then((redirectURL) => {
      wpIdp.createClientApp(redirectURL);
      wpIdp.logout();
    });

    // Step 4️⃣: Fill OAuth details in MiniOrange using captured values
    cy.then(() => {
      moIdp.login();
      moIdp.fillOAuthDetails(
        Cypress.env('clientIdValue'),
        Cypress.env('clientSecretValue'),
        Cypress.env('authorizeEndpoint'),
        Cypress.env('accessTokenEndpoint'),
        Cypress.env('userInfoEndpoint')
      );
    });

    // Step 5️⃣: Create user and app in MiniOrange
    userApp.createUserAndApp();

    // Step 6️⃣: Logout cleanup
    moIdp.logout();
  });
});