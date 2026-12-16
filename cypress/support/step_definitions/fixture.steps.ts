import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { loginPage, samplesPage } from "../pages";
import type { NewSample } from "../pages/components/SampleForm";
import type { UserRole, Users } from "../types";

When("I sign in as the {string} user", (role: UserRole) => {
    cy.fixture<Users>("users").then((users) => {
        const { email, password } = users[role];
        loginPage.signIn(email, password);
    });
});


Then("the header should show the {string} user's email", (role: UserRole) => {
    cy.fixture<Users>("users").then((users) => {
        samplesPage.header.userEmail().should("have.text", users[role].email);
    });
});

Given("I am signed in as the {string} user", (role: UserRole) => {
    cy.loginByApi(role);
});

When("I add the {string} sample", (name: string) => {
    cy.fixture<NewSample>(`samples/${name}.json`).then((sample) => {
        samplesPage.form.add(sample);
    });
});