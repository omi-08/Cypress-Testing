describe('template spec', () => {
  it('passes', () => {
        cy.visit("https://omtest.miniorange.in/moas/login")
    cy.log("open login page")

    cy.get("#username").type("om.shinde@xecurify.com")
    cy.log("enter username")
    cy.get('[type="submit"]').click()
    cy.wait(2000)
    cy.get("#plaintextPassword").type("Os@9834817265")
    cy.log("Enter Password")
    cy.get('[value="Login"]').click({ force: true })
    cy.log("LOgin")
   
   // Wait for dashboard
    //cy.url().should('include', '/admin/customer/home')

    // Close intro popup if it appears
    cy.get('body').then(($body) => {
      if ($body.find('button:contains("Next")').length) {
        cy.contains("Next").click({ force: true })
      }cy.wait(2000)
      if ($body.find('button:contains("Next")').length) {
        cy.contains("Next").click({ force: true })
      }cy.wait(2000)
      if ($body.find('button:contains("Finish")').length) {
        cy.contains("Finish").click({ force: true })
      }
  
  })

 
    //user creation
    cy.get('[href="/moas/admin/customer/enduseradminlist"]').click({force:true})
    cy.contains("Add User").click({force:true})
    //cy.get('#button2').click()
    cy.get('#primaryEmail').type("omkar@gmail.com")
  
    cy.get('#fname').type("omkar")
    cy.get('#lname').type("kar")
    cy.get('[type="password"]').type("9834817265")
    cy.get('[value="Create User"]').click()
    cy.wait(2000)

  //App Creation
  cy.get('[href="/moas/admin/customer/apps"]').click({force:true})
  cy.get('[data-testid="add-app-button"]').click()
  cy.get('[data-testid="app-type-select"]').select('JWT',{force:true})
  cy.get('[data-testid="jwt-app-jwt-featured-app-card"]').click()
  cy.get('[data-testid="appname-input"]').type("OAuthJWT")
  cy.get('[data-testid="redirecturls-field"]').type("https://jwt.io")
  cy.get('[data-testid="save-button"]').click()
  cy.get('#add-policy-button').click()
  cy.get('#react-select-2-input').type('DEFAULT{enter}',{force:true})
  cy.get('[data-testid="submit-policy-button"]').click({force:true})
  cy.get('[data-testid="endpoints-tab"]').click()



    // ✅ Copy the endpoint URL from the input field

// cy.get('input[data-testid="url-0-0"]').invoke('val').then((fullUrl) => {
//         cy.wrap(fullUrl).as('copiedLink');
//       });
//       cy.wait(1000)
//       cy.get('#profile-link').click()
//       cy.get('#signout-link').click()
//       cy.url().should('include', '/moas/login')
//       cy.get('@copiedLink').then((link) => {
//         cy.visit(link);
//       });
//       Cypress.on('uncaught:exception', (err, runnable) => {
//         return false;
//         });
//       cy.get('#username').type('om@gmail.com');
//     cy.get('#loginbutton').click();
//     cy.get('#plaintextPassword').type('9834817265');            
//     cy.get('#loginbutton').click();

//     cy.origin('https://www.jwt.io', () => {
//     cy.on('uncaught:exception', (err) => {
//         if (err.message.includes('React error') || err.message.includes('Minified')) {
//         return false;
//         }
//     });
//     cy.get('.use-hash-warning_button__VNwMI').click();
//     });
//     cy.contains('span.token.string', 'om@gmail.com')
//     cy.log('Found the user associated ', 'om@gmail.com')
//     });


cy.get('#url-0-0')
  .invoke('val')
  .then((endpointUrl) => {
    cy.log('✅ Copied Endpoint URL: ' + endpointUrl);

    // ✅ Logout if user is already logged in
    cy.get('body').then(($body) => {
      if ($body.find('#profile-link').length) {
        cy.get('#profile-link').click({ force: true });
        cy.get('#signout-link').click({ force: true });
        Cypress.on('uncaught:exception', () => false);
        cy.url().should('include', '/moas/login');
      }
    });

    // ✅ Visit endpoint and perform login
    cy.visit(endpointUrl);
    cy.get('#username').type('om@gmail.com');
    cy.get('#loginbutton').click();
    cy.get('#plaintextPassword').type('9834817265', { log: false });
    cy.get('#loginbutton').click();

    cy.wait(2000); // wait for token to be stored

    // ✅ Get and decode JWT token from cookie
    cy.getCookie('token').then((cookie) => {
      expect(cookie, 'Token cookie should exist').to.not.be.null;

      cy.log('✅ JWT Token: ' + cookie.value);

      // Decode JWT payload without using const
      let parts = cookie.value.split('.');
      let base64Url = parts[1];
      let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      let decoded = JSON.parse(window.atob(base64));

      cy.log('Decoded JWT Payload: ' + JSON.stringify(decoded, null, 2));

      // ✅ Assert email or sub field
      expect(decoded.email || decoded.sub).to.eq('om@gmail.com');
    });
  });
  })

})
  
