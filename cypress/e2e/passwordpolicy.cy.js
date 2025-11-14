describe('template spec', () => {
  it('passes', () => {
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

    // cy.get('.btn.btn-dark.w-50').click();
    // cy.get('.sc-aXZVg.dOkNpk.sc-eqUAAy.cKEVut').click();
    // cy.get('.btn.btn-light').click();

    cy.log("MiniOrange Login successful");

    cy.get('[data-testid="greeting-message"]').should('contain.text', 'Get started in minutes');

    
    cy.get('[data-testid="policy-menu-link"]').click()
    cy.get('[data-testid="sidebar-password-policy-link"]').click()
    cy.get('#simple-tab-1').click()
    // Open the dropdown
    // Select "2" from the dropdown (force select if needed) 
    cy.wait(2000);  
    cy.get('[data-testid="no-of-attempts-dropdown"]').select('2', { force: true });
    cy.get('[data-testid="save-button"]').click({ force: true });
    cy.wait(1000); // small delay to ensure backend update
    
   // user creation
    cy.get('[data-testid="sidebar-user-list-link"]').click({force:true})
    cy.get('#button2').click()
    cy.wait(1000)
    cy.get('#primaryEmail').type("vedant@gmail.com")
    cy.get('#fname').type("vedant")
    cy.get('#lname').type("ved")
    cy.get('[type="password"]').type("12345678")
    cy.get('[value="Create User"]').click()
    cy.wait(2000)
    //logout
    cy.get('#acc').click()
    cy.get('[href="/moas/logout"]').click()
   //1
     cy.get('#username')
      .should('have.attr', 'placeholder', 'Enter your username or email here.')
      .type("vedant@gmail.com");

    cy.get('#loginbutton').click();
  
    cy.get('#dynamicUserName')
    cy.get('#plaintextPassword')
      
      .type("Os@9834817265");

    cy.get('#loginbutton').click();
     cy.wait(2000)
     //2
   
    cy.get('#loginbutton').click();
    cy.wait(2000)
     //admin
     cy.get('#username')
     .clear()
      .get('#username')
      .type("om.shinde@xecurify.com");

    cy.get('#loginbutton').click();

    cy.get('#dynamicUserName').should('have.text', 'om.shinde@xecurify.com');
    cy.get('#plaintextPassword')
      .type("Os@9834817265");

    cy.get('#loginbutton').click();
    cy.get('[href="login"]').click()
    cy.wait(1000)

    //again login 
    cy.get('#username')
      .should('have.attr', 'placeholder', 'Enter your username or email here.')
      .type("om.shinde@xecurify.com");

    cy.get('#loginbutton').click();

    cy.get('#dynamicUserName').should('have.text', 'om.shinde@xecurify.com');
    cy.get('#plaintextPassword')
      .should('have.attr', 'placeholder', "Enter your password here.")
      .type("Os@9834817265");

    cy.get('#loginbutton').click();

   //view locked user
   cy.get('[data-testid="sidebar-user-list-link"]').click({force:true})
   cy.get('[href="/moas/admin/customer/disableduserslist"]').click()
   
   cy.get('[data-bs-original-title="Enable User"]').click()
   cy.contains('button', 'Yes').click()
   
     //logout
    cy.get('#acc').click()
    cy.get('[href="/moas/logout"]').click()

   //user login
    cy.get('#username')
      .should('have.attr', 'placeholder', 'Enter your username or email here.')
      .type("vedant@gmail.com");

    cy.get('#loginbutton').click();
  
    cy.get('#dynamicUserName')
    cy.get('#plaintextPassword')
      
      .type("12345678");

    cy.get('#loginbutton').click();
  

  })
})