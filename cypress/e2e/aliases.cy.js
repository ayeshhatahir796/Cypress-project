describe("Alias practice", () => {
  beforeEach(() => {
    cy.login("standard_user", "secret_sauce");
  });

  it("Alias Practice: saves an element with .as() and reuses it with @alias", () => {
    // Save the first product card as an alias...
    cy.get(".inventory_item").first().as("firstItem");

    // ...read its name from the alias...
    cy.get("@firstItem")
      .find(".inventory_item_name")
      .invoke("text")
      .as("firstItemName");

    // ...then use the SAME alias again later in the test to act on it.
    cy.get("@firstItem").find("button").click();

    cy.get("@firstItemName").then((name) => {
      cy.get(".shopping_cart_badge").should("have.text", "1");
      cy.get(".shopping_cart_link").click();
      cy.get(".cart_item").find(".inventory_item_name").should("have.text", name);
    });
  });
});
