import { loginSelectors } from '../Utils/selectors';
import loginData from '../fixtures/loginData.json';

export class LoginPage {
  visit() {
    cy.visit('https://omtest.miniorange.in/moas/login');
  }

  login() {
    cy.get(loginSelectors.usernameInput)
      .should('have.attr', 'placeholder', 'Enter your username or email here.')
      .type(loginData.username);

    cy.get(loginSelectors.loginButton).click();

    cy.get(loginSelectors.dynamicUserName)
      .should('have.text', loginData.username);

    cy.get(loginSelectors.passwordInput)
      .should('have.attr', 'placeholder', 'Enter your password here.')
      .type(loginData.password);

    cy.get(loginSelectors.loginButton).click();
  }
}
