import { AppActions } from "../pages/login";

const app = new AppActions();

describe("End-to-End Flow: Login → Create User → Create Group", function () {
  
  before(function () {
    // Load all test data from combined fixture
    cy.fixture("testData").then((data) => {
      this.data = data;
    });
  });

  it.only("Login, Create User, and Create Group", function () {
    const { loginData, userData, groupData } = this.data;

    // Step 1️⃣ Login
    app.login(loginData.url, loginData.username, loginData.password);

    // Step 2️⃣ Create User
    app.createUser(
      userData.email,
      userData.firstName,
      userData.lastName,
      userData.password
    );

    // Step 3️⃣ Create Group
    app.createGroup(groupData.groupName);
  });
});
