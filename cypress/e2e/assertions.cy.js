describe("Assertion practice", () => {
  beforeEach(() => {
    // beforeEach Hook exercise: every test in this file starts logged in,
    // without repeating the login steps in each `it`.
    cy.login("standard_user", "secret_sauce");
  });

  it("asserts the shopping cart icon is visible (be.visible)", () => {
    cy.get(".shopping_cart_link").should("be.visible");
  });

  it("asserts the page title has exact text (have.text)", () => {
    cy.get(".title").should("have.text", "Products");
  });

  it("asserts the first product's add-to-cart button is a real <button> (have.attr)", () => {
    cy.get(".inventory_item").first().find("button").should("have.attr", "id").and("include", "add-to-cart");
  });

  it("Negative assertion: no error banner is shown while browsing normally", () => {
    cy.get('[data-test="error"]').should("not.exist");
  });
});
