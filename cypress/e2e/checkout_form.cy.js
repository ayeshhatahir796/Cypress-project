describe("Checkout form", () => {
  beforeEach(() => {
    cy.login("standard_user", "secret_sauce");
  });

  it("Form Test 1: completing the checkout form shows the order confirmation", () => {
    // Add an item so the cart isn't empty, then go to checkout.
    cy.get('[data-test^="add-to-cart"]').first().click();
    cy.get(".shopping_cart_link").click();
    cy.get('[data-test="checkout"]').click();

    // Fill out the "Your Information" form.
    cy.get('[data-test="firstName"]').type("Ayesha");
    cy.get('[data-test="lastName"]').type("Khan");
    cy.get('[data-test="postalCode"]').type("54000");
    cy.get('[data-test="continue"]').click();

    // Submit the order.
    cy.get('[data-test="finish"]').click();

    // Assert the confirmation.
    cy.get('[data-test="complete-header"]').should(
      "have.text",
      "Thank you for your order!"
    );
  });
});
