import { LoginPage } from '../Pages/LoginPage';

const loginPage = new LoginPage();

describe('template spec', () => {
  it('passes', () => {
    loginPage.visit();
    loginPage.login();
  });
});
