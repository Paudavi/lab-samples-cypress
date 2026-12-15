import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I am on the sign in page", () => {
    cy.visit("/");
});

When("I sign in as {string} with password {string}", (email: string, password: string) => {
    cy.get('[data-testid="login-email"]').type(email);
    cy.get('[data-testid="login-password"]').type(password);
    cy.get('[data-testid="login-submit"]').click();
});

Then("the header should show {string}", (email: string) => {
    cy.get('[data-testid="user-email"]').should("have.text", email);
})