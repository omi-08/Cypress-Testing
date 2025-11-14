Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes("Failed to execute 'writeText' on 'Clipboard'") ||
    err.message.includes("intlTelInput")
  ) {
    return false; // ignore known benign errors
  }
});


describe('MiniOrange to WordPress IDP Integration', () => {
  it('Completes full OAuth setup between MiniOrange and WordPress', () => {

    // -----------------------
    // STEP 1️: Login to MiniOrange
    // -----------------------
    cy.visit('https://omtest.miniorange.in/moas/login');

    cy.get('#username')
      .should('have.attr', 'placeholder', 'Enter your username or email here.')
      .type("om.shinde@xecurify.com");

    cy.get('#loginbutton').click();
    cy.get('#dynamicUserName').should('have.text', 'om.shinde@xecurify.com');
    cy.get('#plaintextPassword')
      .should('have.attr', 'placeholder', "Enter your password here.")
      .type("Os@9834817265");

    cy.get('#loginbutton').click();
    cy.get('.btn.btn-dark.w-50').click();
    cy.get('.sc-aXZVg.dOkNpk.sc-eqUAAy.cKEVut').click();
    cy.get('.btn.btn-light').click();

    cy.log("MiniOrange Login successful");
    cy.get('[data-testid="greeting-message"]').should('contain.text', 'Get started in minutes');


   
    // -----------------------
    // STEP 2️: Create OAuth IDP connection in MiniOrange
    // -----------------------
    cy.get('[data-testid="sidebar-identity-provider-link"]',{ timeout: 15000 }).click({force:true});
    cy.get('[data-testid="add-connection-button"]').click();
    cy.get('[data-testid="idp-type-select"]').select('OAuth/OpenID');
    cy.get('#searchIdpSource').type('OAuth');
    cy.get('[data-testid="oauth-provider-oauth-idp-card"]').click();
    cy.wait(2000);
    cy.get('[data-testid="oauthcallbackurl-copy-btn"]').click();

    cy.get('[data-testid="oauthcallbackurl-input"]').invoke('val').then((SSOURL) => {
      cy.wrap(SSOURL).as('copiedURL');
      cy.log('Copied Redirect URL:', SSOURL);
    });

    cy.wait(1000);
    cy.get('[data-testid="profile-link"]').click();
    cy.get('[data-testid="signout-link"]').click();

    // -----------------------
    // STEP 3️: Go to WordPress → Create Client App
    // -----------------------
    cy.get('@copiedURL').then((copiedURL) => {
      cy.origin(
        'https://dev-oauthservers.pantheonsite.io',
        { args: { copiedURL } },
        ({ copiedURL }) => {

          Cypress.on('uncaught:exception', (err) => {
            if (
              err.message.includes('intlTelInput') ||
              err.message.includes('Clipboard') ||
              err.message.includes('Cannot read properties of null')
            ) {
              return false;
            }
          });

          cy.visit('/wp-admin/');
          cy.wait(8000);

          // Login to WP
          cy.get('#main-content .pds-button', { timeout: 10000 }).wait(5000).click();
          cy.get('#user_login').type('om');
          cy.get('.wp-pwd').type('Passw0rd.');
          cy.get('#wp-submit').click();

          // Go to OAuth Server Settings
          cy.get('[href="admin.php?page=mo_oauth_server_settings"]', { timeout: 10000 }).click();
          cy.wait(2000);

          cy.get('.mo_table_layout .button.button-primary.button-large').click();
          cy.wait(1000);
          cy.get('#mo_oauth_custom_client_name').type('Wordpress IDP');

          // Use copied URL
          cy.log('Using Copied Redirect URL in WP:', copiedURL);
          cy.get('[name="mo_oauth_client_redirect_url"]').type(copiedURL);

          // Save client
          cy.get('.mo_table_layout [value="Save Client"]').click();
          cy.wait(2000);

          // Capture Client ID & Secret
          cy.contains('.mo_table_layout h3', 'Clients List')
            .parent()
            .find('table.tableborder tr')
            .eq(1)
            .within(() => {
              cy.get('td').eq(1).invoke('text').then((clientId) => {
                cy.get('td').eq(2).invoke('text').then((clientSecret) => {
                  Cypress.env('clientIdValue', clientId.trim());
                  Cypress.env('clientSecretValue', clientSecret.trim());
                  cy.log('Client ID:', clientId.trim());
                  cy.log('Client Secret:', clientSecret.trim());
                });
              });
            });

          // Capture OAuth Endpoints
          cy.contains('.mo_table_layout td', 'Authorize Endpoint')
            .parent('tr')
            .find('td')
            .eq(1)
            .invoke('text')
            .then((url) => {
              Cypress.env('authorizeEndpoint', url.trim());
              cy.log('Authorize Endpoint:', url.trim());
            });

          cy.contains('.mo_table_layout td', 'Access Token Endpoint')
            .parent('tr')
            .find('td')
            .eq(1)
            .invoke('text')
            .then((url) => {
              Cypress.env('accessTokenEndpoint', url.trim());
              cy.log('Access Token Endpoint:', url.trim());
            });

          cy.contains('.mo_table_layout td', 'Get User Info Endpoint')
            .parent('tr')
            .find('td')
            .eq(1)
            .invoke('text')
            .then((url) => {
              Cypress.env('userInfoEndpoint', url.trim());
              cy.log('User Info Endpoint:', url.trim());
            });
        }
      ).then(() => {
        cy.log('All Endpoints Captured Successfully');
      });
    });
    

    // -----------------------
    // STEP 4️: Use captured credentials in MiniOrange
    // -----------------------
    cy.then(() => {
      const clientIdValue = Cypress.env('clientIdValue');
      const clientSecretValue = Cypress.env('clientSecretValue');
      const authorizeEndpoint = Cypress.env('authorizeEndpoint');
      const tokenEndpoint = Cypress.env('accessTokenEndpoint');
      const userInfoEndpoint = Cypress.env('userInfoEndpoint');

      cy.log('Using Captured Client ID:', clientIdValue);
      cy.log('Using Captured Client Secret:', clientSecretValue);
      cy.log('Endpoints:', {
        authorizeEndpoint,
        tokenEndpoint,
        userInfoEndpoint
      });
     cy.origin('https://dev-oauthservers.pantheonsite.io', () => {
    cy.get('a[href*="action=logout"]').click({ force: true });
  });
      // Login again to MiniOrange
      cy.visit('https://omtest.miniorange.in/moas/login');
      cy.get('#username').type("om.shinde@xecurify.com");
      cy.get('#loginbutton').click();
      cy.get('#dynamicUserName').should('have.text', 'om.shinde@xecurify.com');
      cy.get('#plaintextPassword').type("Os@9834817265");
      cy.get('#loginbutton').click();

      cy.get('[data-testid="not-interested-button"]').click();
      cy.get('[data-testid="got-it-button"]').click();
      cy.get('[data-testid="greeting-message"]').should('contain.text', 'Get started in minutes');
      cy.log('MiniOrange Login successful again');

      // Fill captured values in IDP form
      cy.get('[data-testid="sidebar-identity-provider-link"]').click();
      cy.get('[data-testid="add-connection-button"]').click();
      cy.get('[data-testid="idp-type-select"]').select('OAuth/OpenID');
      cy.get('#searchIdpSource').type('OAuth');
      cy.get('[data-testid="oauth-provider-oauth-idp-card"]').click();
      cy.wait(2000);

      cy.get('[data-testid="advance-config-tab"]').click()
      cy.get('#showIdpToUsers').check()
      cy.get('[data-testid="basic-config-tab"]').click()
      cy.get('[data-testid="clientid-input"]').type(clientIdValue);
      cy.get('[data-testid="clientsecret-input"]').type(clientSecretValue);
      cy.get('[data-testid="authorizeendpoint-input"]').type(authorizeEndpoint);
      cy.get('[data-testid="tokenendpoint-input"]').type(tokenEndpoint);
      cy.get('[data-testid="userinfoendpoint-input"]').type(userInfoEndpoint);
      cy.get('[data-testid="scope-input"]').type('profile openid email');
      cy.get('[data-testid="save-button"]').click({ force: true });
  
      cy.get('[data-testid="actions-button-OAuth Provider"]',{ timeout: 20000 }).click();
      cy.get('[data-testid="make_default-menu-item"]').click();
      cy.contains('button.add-app', 'Make Default').click();
     //user creation
     cy.get('[href="/moas/admin/customer/enduseradminlist"]').click({force:true})
    cy.contains("Add User").click({force:true})
    //cy.get('#button2').click()
    cy.get('[data-testid="users-menu-link"]').click()
    cy.get('#button2').click()
    wait(1000)
    cy.get('#primaryEmail').type("vedant@gmail.com")
  
    cy.get('#fname').type("vedant")
    cy.get('#lname').type("ved")
    cy.get('[type="password"]').type("12345678")
    cy.get('[value="Create User"]').click()
    cy.wait(2000)
      
    //Group creation
    cy.get('[href="/moas/admin/customer/getgroups"]').click({force:true})
    cy.get('[href="creategroup"]').click()
    cy.get('#groupName').type("Testing")
    cy.get("#save").click()
    cy.wait(2000) 

   cy.get('[href="/moas/admin/customer/apps"]').click({force:true})
  cy.get('[data-testid="add-app-button"]').click()
  cy.get('[data-testid="app-type-select"]').select('JWT',{force:true})
  cy.get('[data-testid="jwt-app-jwt-featured-app-card"]').click()
  cy.get('[data-testid="appname-input"]').type("OAuthJWT")
  cy.get('[data-testid="redirecturls-field"]').type("https://jwt.io")
  cy.get('[data-testid="save-button"]').click()
  cy.get('#add-policy-button').click()
  cy.get('#react-select-2-input').type('jwt{enter}',{force:true})
  cy.get('[data-testid="submit-policy-button"]').click({force:true})
  cy.get('[data-testid="login_options-tab"]').click() //word
  cy.get('[data-testid="identitysource.displayname-dropdown"]').select('OAuth Provider',{force:true})
  cy.get('[data-testid="endpoints-tab"]').click()

  
  //cy.get('button[aria-label="copy to clipboard"]').first().click({ force: true });

// Get the URL value from the input field
// Get the redirect/client URL and store it
cy.get('[data-testid="url-1-0"]', { timeout: 10000 })
  .invoke('val')
  .then((url) => {
    if (!url) {
      throw new Error('Client ID URL is empty.');
    }
    cy.log('Client ID URL:', url);
    cy.wrap(url).as('clientid');
  });

// Wait for toast to disappear
cy.get('.Toastify__toast-container', { timeout: 10000 }).should('not.exist');

// Logout
cy.get('[data-testid="profile-link"]').click();
cy.get('[data-testid="signout-link"]').click();

// Use the URL on a different origin
cy.get('@clientid').then((url) => {
  cy.visit(url)
  });
});

//cy.wait(5000)

// cy.visit('https://dev-oauthservers.pantheonsite.io/', () => {

//     // Wait for the page to load
//     cy.wait(4000);

//     // Handle Continue button if present
//     cy.get('body').then(($body) => {
//       if ($body.find('button:contains("Continue")').length) {
//         cy.contains('Continue').click({ force: true });
//         cy.log('Clicked Continue on WordPress');
//       }
//     });

//     // Example: click login or continue button on WordPress page
//     cy.get('.pds-button').click({ force: true });
// })

  });
});



// Wait for clean state



          

