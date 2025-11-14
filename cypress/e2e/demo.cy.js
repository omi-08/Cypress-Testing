// describe('Create user and assign to group', () => {
//   it('logs in, creates a new user, and assigns it to a group', () => {
    // Step 1: Login

import { LoginPage } from "../pages/LoginSelector";

const loginPage = new LoginPage();


  describe('Create user and assign to group', () => {
  //  beforeEach( () => {

  //    cy.fixture("loginData").then((data) => {
  //     this.data = data;
  //   });


  //   // cy.visit("https://omtest.miniorange.in/moas/login")
  //   // cy.log("open login page")

  //   // cy.get("#username").type("om.shinde@xecurify.com")
  //   // cy.log("enter username")
  //   // cy.get('[type="submit"]').click()
  //   // cy.wait(2000)
  //   // cy.get("#plaintextPassword").type("Os@9834817265")
  //   // cy.log("Enter Password")
  //   // cy.get('[value="Login"]').click({ force: true })
  //   // cy.log("LOgin")
   
  //  // Wait for dashboard
  //   // cy.url().should('include', '/admin/customer/home')

  //   // // Close intro popup if it appears
  //   // cy.get('body').then(($body) => {
  //   //   if ($body.find('button:contains("Next")').length) {
  //   //     cy.contains("Next").click({ force: true })
  //   //   }cy.wait(2000)
  //   //   if ($body.find('button:contains("Next")').length) {
  //   //     cy.contains("Next").click({ force: true })
  //   //   }cy.wait(2000)
  //   //   if ($body.find('button:contains("Finish")').length) {
  //   //     cy.contains("Finish").click({ force: true })
  //   //   }
  //   // })

  // })

   beforeEach(function () {
    cy.fixture("loginData").then((data) => {
      this.data = data;
      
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
    });
  });

  it.only('Login', function () {   // ✅ use "function()", not "() =>"
    loginPage.login(this.data.url, this.data.username, this.data.password);
  });

  //user creation
  it('User creation',()=>{
  //   cy.visit("https://omtest.miniorange.in/moas/login")

  //   cy.get("#username").type("om.shinde@xecurify.com")
  //   cy.get('[type="submit"]').click()
  //   cy.wait(2000)
  //   cy.get("#plaintextPassword").type("Os@9834817265")
  //   cy.get('[value="Login"]').click({ force: true })
   
  //  // Wait for dashboard
  //   cy.url().should('include', '/admin/customer/home')
    //cy.contains("User List").click({force:true})
    cy.get('[href="/moas/admin/customer/enduseradminlist"]').click({force:true})
    //cy.contains("Add User").click({force:true})
    cy.get('#button2').click()
    cy.get('#primaryEmail').type("om@gmail.com")
  
    cy.get('#fname').type("om")
    cy.get('#lname').type("shinde")
    cy.get('[type="password"]').type("9834817265")
    cy.get('[value="Create User"]').click()
    cy.wait(2000)
  })
  //Create Group
   it('create group',()=>{ 
       cy.get('[data-testid="groups-menu-link"]').click()        
          cy.get('[href="/moas/admin/customer/getgroups"]').should('contain.text','Manage Groups').click()

        cy.get('[href="creategroup"').should('have.text', 'Create Group').and('be.visible').click()
        cy.get('#groupName').should('exist').and('have.attr', 'name',"groupName").type("CypressTestGroup2")
        cy.get('#save').should('have.attr', 'value', 'Create Group').click()

    cy.get('#error-alert-message, #success-alert-message', { timeout: 1000 }).then((x) => {
    if (x.is(':visible') && x.attr('id') === 'error-alert-message') {
      cy.log('Group already exists with this name.')
    } else {
      cy.log('Group created successfully.')
    }
    })
    // cy.url().should('include', '/admin/customer/home')
    // cy.get('[href="/moas/admin/customer/getgroups"]').click({force:true})
    // cy.get('[href="creategroup"]').click()
    // cy.get('#groupName').type("Testing")
    // cy.get("#save").click()
    // cy.wait(2000)
   })
   //Assign User

   it("Assign user",()=>{
    // cy.visit("https://omtest.miniorange.in/moas/login")

    // cy.get("#username").type("om.shinde@xecurify.com")
    // cy.get('[type="submit"]').click()
    // cy.wait(2000)
    // cy.get("#plaintextPassword").type("Os@9834817265")
    // cy.get('[value="Login"]').click({ force: true })
   
   // Wait for dashboard
    cy.url().should('include', '/admin/customer/home')

    cy.get('[href="/moas/admin/customer/getgroups"]').click({force:true})
    cy.get('#groupSearch').type("Testing")
    cy.get('#groupSearchButton').click()
    cy.get("#dropdownMenuGrp").click()
    // cy.get('.dropdown-toggle.dropdown-link').click({ force: true }) // Second dropdown (group)
    // cy.contains('#dropdownMenuGrp', 'Testing').click({ force: true }) 
    cy.get('[href="/moas/admin/customer/managegroup?id=44607"]').click({ force: true })
    cy.get('[value="om@gmail.com"]').click()
    
    cy.get('#bulkactionselect').select(1) //1 is indexing in select option
    cy.get('[onclick="bulkaction()"]').click({force:true})
    cy.wait(2000)

    cy.get('[href="/moas/admin/customer/getgroups"]').click({force:true})
    cy.get('[href="creategroup"]').click()
    cy.get('#groupName').type("Testing")
    cy.get("#save").click()
    cy.wait(2000)
   })

   //delete user
    it("delete user",()=>{
    // cy.visit("https://omtest.miniorange.in/moas/login")

    // cy.get("#username").type("om.shinde@xecurify.com")
    // cy.get('[type="submit"]').click()
    // cy.wait(2000)
    // cy.get("#plaintextPassword").type("Os@9834817265")
    // cy.get('[value="Login"]').click({ force: true })


    cy.get('[href="/moas/admin/customer/enduseradminlist"]').click({force:true})
    cy.get('[value="om@gmail.com"]').click()
    cy.get('#bulkactionselect').select(3)
    cy.wait(2000)
    cy.get('[onclick="bulkaction()"]').click({force:true})
    cy.contains('Confirm Delete').click({force:true})

    
  })
  it("delete group",()=>{

    cy.get('[href="/moas/admin/customer/getgroups"]').click({force:true})
    cy.get('#groupSearch').type("Testing")
    cy.get('#groupSearchButton').click()
    cy.get('[value="44607"]').click()
    cy.get('#bulkactionselect').select(3)
    cy.get('[onclick="bulkaction()"]').click()
    cy.contains("Confirm Delete").click({force:true})
    
  })
})
