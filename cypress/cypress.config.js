const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
// export default defineConfig({
//   e2e: {
//     baseUrl: 'https://omtest.miniorange.in',
//     chromeWebSecurity: false,
//     testIsolation: false,
//     experimentalSessionAndOrigin: true,
//     video: false,
//     screenshotOnRunFailure: true,
//     defaultCommandTimeout: 20000,
//     viewportWidth: 1366,
//     viewportHeight: 768,
//   },

// // e2e: {
// //   specPattern: "e2e/**/*.cy.js"
// //   supportFile: "cypress/support/e2e.js"
// // }
// });
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://omtest.miniorange.in',
    chromeWebSecurity: false,
    testIsolation: false,
    experimentalSessionAndOrigin: true,
    video: false,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 20000,
    viewportWidth: 1366,
    viewportHeight: 768,
  },
});

