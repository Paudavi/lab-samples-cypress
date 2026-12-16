import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { loginPage, samplesPage } from "../pages";

Given("I am on the sign in page", () => {
    loginPage.visit();
});

When("I sign in as {string} with password {string}", (email: string, password: string) => {
    loginPage.signIn(email, password);
});

Then("the header should show {string}", (email: string) => {
    samplesPage.header.userEmail().should("have.text", email);
});

When("I sign out", () => {
    samplesPage.header.logout();
});

Then("I should see the samples page", () => {
    samplesPage.table.self().should("be.visible");
});

Then("I should see the sign in page", () => {
    loginPage.form().should("be.visible");
});

Given("I am signed in", () => {
    cy.loginByApi();
});

When("I sign in", () => {
    cy.loginByUi();
});

Then("I should see the error {string}", (message: string) => {
    loginPage.error().should("be.visible").and("have.text", message);
});