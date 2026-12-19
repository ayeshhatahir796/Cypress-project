describe("Navigation", () => {
  beforeEach(() => {
    cy.login("standard_user", "secret_sauce");
  });

  it("Navigation Test 1: clicking a product name opens its detail page", () => {
    cy.get(".inventory_item_name").first().invoke("text").then((productName) => {
      cy.get(".inventory_item_name").first().click();

      cy.url().should("include", "/inventory-item.html");
      cy.get(".inventory_details_name").should("have.text", productName);
    });
  });

  it("Navigation Test 2: visiting the products page then the cart page shows the right heading each time", () => {
    // Page 1: products page
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");

    // Page 2: cart page
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.get(".title").should("have.text", "Your Cart");
  });
});
