/*import  MiniOrangePage  from '../cypress/cypress/pages/MiniOrangePage.js';
import  WordPressPage  from '../cypress/cypress/pages/WordPressPage.js';
import credentials from '../cypress/cypress/fixtures/credentials.json';
*/
import MiniOrangePage from '../pages/MiniOrangePage';
import WordPressPage from '../pages/WordPressPage';
import credentials from '../fixtures/credentials.json';


const miniOrange = new MiniOrangePage();
const wordpress = new WordPressPage();

describe('MiniOrange to WordPress IDP Integration', () => {

  before(() => {
    miniOrange.handleKnownErrors();
  });

  it('Completes full OAuth setup between MiniOrange and WordPress', () => {
    // Step 1: MiniOrange login
    miniOrange.visit(credentials.miniOrange.url);
    miniOrange.login(credentials.miniOrange.username, credentials.miniOrange.password);

    // Step 2: Create IDP connection and copy redirect URL
    miniOrange.openIDPSection();
    miniOrange.createOAuthConnection();

    miniOrange.copyCallbackURL().then((redirectUrl) => {
      miniOrange.logout();

      // Step 3: WordPress setup
      cy.origin(credentials.wordpress.url, { args: { redirectUrl } }, ({ redirectUrl }) => {
        const { WordPressPage } = require('../pages/WordPressPage');
        const wp = new WordPressPage();

        wp.login('om', 'Passw0rd.');
        wp.createClientApp('WordPress IDP', redirectUrl);
        wp.captureEndpoints().then((endpoints) => {
          Cypress.env('authorize', endpoints.authorize);
          Cypress.env('token', endpoints.token);
          Cypress.env('userInfo', endpoints.userInfo);
        });
      });
    });

    // Step 4: Use captured credentials in MiniOrange
    cy.then(() => {
      const clientId = Cypress.env('clientIdValue');
      const clientSecret = Cypress.env('clientSecretValue');
      const authorize = Cypress.env('authorize');
      const token = Cypress.env('token');
      const userInfo = Cypress.env('userInfo');

      miniOrange.visit(credentials.miniOrange.url);
      miniOrange.login(credentials.miniOrange.username, credentials.miniOrange.password);
      miniOrange.openIDPSection();
      miniOrange.createOAuthConnection();
      miniOrange.fillOAuthDetails(clientId, clientSecret, authorize, token, userInfo);
    });
  });
});
