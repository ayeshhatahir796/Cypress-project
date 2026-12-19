/**
 * Custom command (Task 2 - "Custom Command" exercise).
 * Fills the username/password fields and submits the login form, so tests
 * that just need to be logged in don't repeat these three lines every time.
 */
Cypress.Commands.add("login", (username, password) => {
  cy.visit("/");
  cy.get('[data-test="username"]').type(username);
  cy.get('[data-test="password"]').type(password);
  cy.get('[data-test="login-button"]').click();
});
