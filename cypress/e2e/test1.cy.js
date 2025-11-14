
Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes("Failed to execute 'writeText' on 'Clipboard'") ||
    err.message.includes("intlTelInput")
  ) {
    return false; // ignore known benign errors
  }
});

describe(' User and Application Policy in Different Non Default Groups', () => {
  it.only('Complete flow end-to-end', () => {

    // -----------------------
    // STEP 1️: Login to MiniOrange Dashboard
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
    cy.get('[data-testid="sidebar-identity-provider-link"]').click();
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

          // Login

          cy.get('#main-content .pds-button', { timeout: 10000 }).wait(5000).click();
          cy.get('#user_login').type('om');
          cy.get('.wp-pwd').type('Passw0rd.');
          cy.get('#wp-submit').click();

          // Go to OAuth Server Settings
          
          cy.get('[href="admin.php?page=mo_oauth_server_settings"]',{timeout : 10000}).click();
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


           // Capture Client ID & Client Secret (without using client name)
            cy.contains('.mo_table_layout h3', 'Clients List') // ensures we're in the right section
            .parent() // move to parent div
            .find('table.tableborder tr')
            .eq(1) // the first data row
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
          cy.wait(1000);
          cy.get('.mo_table_layout h2').contains('Endpoints');

          // ✅ Authorization Endpoint (added back)
         // ✅ Correct text match based on actual HTML
            cy.contains('.mo_table_layout td', 'Authorize Endpoint')
            .parent('tr')
            .find('td')
            .eq(1)
            .invoke('text')
            .then((url) => {
                Cypress.env('authorizeEndpoint', url.trim());
                cy.log('Authorize Endpoint:', url.trim());
            });


          // Access Token Endpoint
          cy.contains('.mo_table_layout td', 'Access Token Endpoint')
            .parent('tr')
            .find('td')
            .eq(1)
            .invoke('text')
            .then((url) => {
              Cypress.env('accessTokenEndpoint', url.trim());
              cy.log('Access Token Endpoint:', url.trim());
            });

          // User Info Endpoint
          cy.contains('.mo_table_layout td', 'Get User Info Endpoint')
            .parent('tr')
            .find('td')
            .eq(1)
            .invoke('text')
            .then((url) => {
              Cypress.env('userInfoEndpoint', url.trim());
              cy.log('User Info Endpoint:', url.trim());
            });

           // Scope
            // cy.contains('.mo_table_layout td', 'Scope')
            // .parent('tr')
            // .find('td')
            // .eq(1)
            // .invoke('text')
            // .then((scope) => {
            //     // 🧹 Remove  , line breaks, and multiple spaces
            //     const cleanScope = scope.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
            //     Cypress.env('scopeValue', cleanScope);
            //     cy.log('Scope:', cleanScope);
            // });

            })
            .then(() => {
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
      //const scopeValue = Cypress.env('scopeValue');

      cy.log('Using Captured Client ID:', clientIdValue);
      cy.log('Using Captured Client Secret:', clientSecretValue);
      cy.log('Endpoints:', {
        authorizeEndpoint,
        tokenEndpoint,
        userInfoEndpoint
        //scopeValue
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

      cy.get('[data-testid="clientid-input"]').type(clientIdValue);
      cy.get('[data-testid="clientsecret-input"]').type(clientSecretValue);
      cy.get('[data-testid="authorizeendpoint-input"]').type(authorizeEndpoint);
      cy.get('[data-testid="tokenendpoint-input"]').type(tokenEndpoint);
      cy.get('[data-testid="userinfoendpoint-input"]').type(userInfoEndpoint);
      cy.get('[data-testid="scope-input"]').type('profile openid email');
      // cy.get('[data-testid="advance-config-tab"]').click()
      // cy.get('[data-testid="domainmapping-input"]').click().type('gmail.com,xecurify.com')
      cy.get('[data-testid="save-button"]').click({force:true});
      cy.get('[data-testid="actions-button-OAuth Provider"]').click()
      cy.get('[data-testid="make_default-menu-item"]').click()
      cy.contains('button.add-app', 'Make Default').click()
      // cy.get('[data-testid="sidebar-apps-link"]').click()

      //visit miniorange for app creation
       cy.get('[data-testid="sidebar-apps-link"]').click()
      cy.get('[href="/moas/admin/customer/apps"]').click({force:true})
       cy.get('[data-testid="add-app-button"]').click()
       cy.get('[data-testid="app-type-select"]').select('OAuth/OpenID',{force:true})
       cy.get('#searchAddApp').click().type('Wordpress')
       cy.get('[data-testid="wordpress-oauth-openid-app-card"]').click()
       cy.get('[data-testid="clientname-input"]').type('OAuth2')
       cy.get('[data-testid="redirecturlsarray[0].redirecturls-input"]').type('https://dev-o-auth.pantheonsite.io')
       cy.get('[data-testid="clientid-input"]').invoke('val').then((url1) => {
  Cypress.env('clientID', url1.trim());
  cy.log('Client ID: ' + url1.trim());

  cy.get('[data-testid="clientsecret-input"]').invoke('val').then((url2) => {
    Cypress.env('clientsecret', url2.trim());
    cy.log('Client Secret: ' + url2.trim());

    cy.get('[data-testid="save-button"]').click();
    cy.get('#add-policy-button').click();
    cy.get('#react-select-2-input').type('DEFAULT{enter}', { force: true });
    cy.get('[data-testid="submit-policy-button"]').click({ force: true });
    cy.get('[data-testid="endpoint_tab"]').click();

    cy.get('[data-testid="miniorangeAsBroker"]').invoke('val').then((url3) => {
      Cypress.env('Brokerurl', url3.trim());
      cy.log('Broker URL: ' + url3.trim());

      cy.get('[data-testid="tokenEndpoints"]').invoke('val').then((url4) => {
        Cypress.env('tokenurl', url4.trim());
        cy.log('Token URL: ' + url4.trim());

        cy.get('[data-testid="userInfoEndpoints"]').invoke('val').then((url5) => {
          Cypress.env('userinfo', url5.trim());
          cy.log('User Info URL: ' + url5.trim());

          // ✅ All variables now defined
          cy.origin(
            'https://dev-o-auth.pantheonsite.io',
            {
              args: {
                clientID: Cypress.env('clientID'),
                clientsecret: Cypress.env('clientsecret'),
                Brokerurl: Cypress.env('Brokerurl'),
                tokenurl: Cypress.env('tokenurl'),
                userinfo: Cypress.env('userinfo'),
              },
            },
            ({ clientID, clientsecret, Brokerurl, tokenurl, userinfo }) => {
              Cypress.on('uncaught:exception', (err) => {
                if (
                  err.message.includes('mo_oauth_client_default_apps_input_filter') ||
                  err.message.includes('intlTelInput') ||
                  err.message.includes('Clipboard') ||
                  err.message.includes('Cannot read properties of null')
                ) {
                  return false;
                }
              });

              cy.visit('/wp-admin/', { timeout: 120000,pageLoadTimeout: 120000 });
              cy.wait(10000);

              cy.get('#main-content .pds-button', { timeout: 20000 })
                .wait(5000)
                .click();
              cy.get('#user_login').type('om');
              cy.get('.wp-pwd').type('Passw0rd.');
              cy.get('#wp-submit').click();
              cy.contains('miniOrange OAuth', { timeout: 20000 }).click({ force: true });
              cy.get('#mo_oauth_client_default_apps_input').type('mini')
              cy.get('[data-appid="miniorange"]',{ timeout: 60000 }).click({force:true});

              cy.get('#mo_oauth_custom_app_name').clear().type('Wordpressnew');
              cy.get('[name="mo_oauth_client_id"]').clear().type(clientID);
              cy.get('#mo_oauth_client_secret').clear().type(clientsecret);
              cy.get('#mo_oauth_authorizeurl').clear().type(Brokerurl);
              cy.get('#mo_oauth_accesstokenurl').clear().type(tokenurl);
              cy.get('#mo_oauth_resourceownerdetailsurl').clear().type(userinfo);
              cy.get('input[value="Save settings"]').click();
              cy.get('#mo_oauth_username_attr').click().type('username')
              cy.wait(5000)
              cy.get('[id="save_config_element"] [name="submit"]').click()
              
              //cy.get('[fdprocessedid="4hubh3"]').click({force:true})
              // cy.get('#mo_oauth_username_attr').type('Username')
              // cy.get('[fdprocessedid="9nssz6"]').click()

              //user creation
          //     cy.get('.dashicons-admin-users').click();  // Open "Users" section
          // cy.get('.page-title-action').click();      // Click "Add New"

          // // Fill in user details
          // cy.get('#user_login',).type('test');
          // cy.wait(2000)
          // cy.get('[name="email"]',).type('test@gmail.com');
          // cy.get('#first_name').type('test');
          // cy.get('#last_name').type('user');
          // cy.get('#pass1').clear().type('Passw0rd.');
          // cy.get('[name="pw_weak"]').click();        // Confirm weak password if required
          // cy.get('#createusersub').should('not.be.disabled').click()
          cy.get('a[href*="action=logout"]').click({force: true})
            })

            
        //       cy.visit('https://omtest.miniorange.in/moas/admin/custome/home')
        // cy.get('#profile-link').click()
        // cy.get('#signout-link').click()
          
      

        //logout
        // cy.get('a[href*="action=logout"]').click({force: true})


         //cy.get('#wp-admin-bar-my-account').click()
          //cy.get('[href="https://dev-o-auth.pantheonsite.io/wp-login.php?action=logout&_wpnonce=07aee46939"]').click()
          // cy.origin('https://dev-o-auth.pantheonsite.io',()=>{

          // cy.visit('wp-login.php?redirect_to=https%3A%2F%2Fdev-o-auth')
          // // cy.wait(6000)
          // // cy.get('#main-content .pds-button', { timeout: 10000 }).wait(5000).click();
          // cy.get('[href="javascript:void(0)"]',{ timeout: 20000 }).click({force:click})
          // cy.get('#user_login',{ timeout: 10000 }).type('omkar');
          // cy.get('.wp-pwd').type('omkar');
          // cy.get('#wp-submit').click();
        
          //   }
          // );


        cy.origin(
      'https://dev-o-auth.pantheonsite.io',
      ()=> {
    cy.visit('/wp-admin/');
    cy.get('.mo_oauth_login_button').click({force:true});
    cy.wait(3000);
    //cy.visit('https://dev-oauthservers.pantheonsite.io/wp-login.php?redirect_to=https%3A%2F%2Fdev-oauthservers.pantheonsite.io')
    cy.wait(2000)
    //cy.get('#user_login',{ timeout: 20000 }).type('omkar',{force:true});
    cy.wait(2000)
    cy.get('.wp-pwd',{ timeout: 20000 }).type('Passw0rd.');
    cy.get('#wp-submit').click();
   }
);
        })
      })
    })
  })
})
    });
  });
  
});
