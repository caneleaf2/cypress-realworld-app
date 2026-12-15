describe("Login screen screenshot", function () {
  it("captures the login screen", function () {
    cy.visit("/signin");

    cy.getBySel("signin-username").should("be.visible");
    cy.getBySel("signin-password").should("be.visible");
    cy.getBySel("signin-submit").should("be.visible");

    cy.screenshot("login-screen");
  });
});
