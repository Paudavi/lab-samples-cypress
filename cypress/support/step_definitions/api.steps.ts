import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import type { Sample, UserRole, Users } from "../types";

const samples = () => cy.get<Cypress.Response<Sample[]>>("@response").its("body");

// ---------- Login ----------

When("I log in through the API as the {string} user", (role: UserRole) => {
    cy.fixture<Users>("users").then((users) => {
        const { email, password } = users[role];
        cy.request({ method: "POST", url: "/api/login", body: { email, password }, failOnStatusCode: false }).as("response");
    });
});

When("I log in through the API with {string} and {string}", (email: string, password: string) => {
    cy.request({ method: "POST", url: "/api/login", body: { email, password }, failOnStatusCode: false }).as("response");
});

Given("I have a token for the {string} user", (role: UserRole) => {
    cy.getToken(role).as("token");
});

When("I log out through the API", function () {
    cy.request({ method: "POST", url: "/api/logout", headers: { Authorization: `Bearer ${this.token}` } });
});

// ---------- Samples ----------

When("I request the samples without a token", () => {
    cy.request({ url: "/api/samples", failOnStatusCode: false }).as("response");
});

When("I request the samples with the token {string}", (token: string) => {
    cy.request({ url: "/api/samples", headers: { Authorization: `Bearer ${token}` }, failOnStatusCode: false }).as("response");
});

When("I request the samples with my token", function () {
    cy.request({ url: "/api/samples", headers: { Authorization: `Bearer ${this.token}` }, failOnStatusCode: false }).as("response");
});

When("I send a GET request to {string}", (path: string) => {
    cy.request({ url: path, failOnStatusCode: false }).as("response");
});

// ---------- Assertions ----------

Then("the response status should be {int}", (status: number) => {
    cy.get<Cypress.Response<unknown>>("@response").its("status").should("eq", status);
});

Then("the response should include a token", () => {
    cy.get<Cypress.Response<{ token: string }>>("@response")
        .its("body.token")
        .should("be.a", "string")
        .and("have.length.greaterThan", 20);
});

Then("the field {string} should be {string}", (field: string, value: string) => {
    cy.get<Cypress.Response<Record<string, unknown>>>("@response").its(`body.${field}`).should("eq", value);
});

Then("the response should be a list of {int} samples", (count: number) => {
    samples().should("be.an", "array").and("have.length", count);
});

Then("every sample should have the fields {string}", (fields: string) => {
    const expected = fields.split(",").map((f) => f.trim());
    samples().each((sample: Sample) => {
        expect(sample).to.include.all.keys(expected);
    });
});

Then("every sample id should look like {string}", (pattern: string) => {
    const regex = new RegExp(`^${pattern.replace(/0/g, "\\d")}$`);
    samples().each((sample: Sample) => {
        expect(sample.id).to.match(regex);
    });
});

Then("every sample id should be unique", () => {
    samples().then((list) => {
        const ids = list.map((s) => s.id);
        expect(new Set(ids).size).to.eq(ids.length);
    });
});

Then("every mass should be a positive number", () => {
    samples().each((sample: Sample) => {
        expect(sample.massDa).to.be.a("number").and.to.be.greaterThan(0);
    });
});

Then("every status should be one of {string}", (list: string) => {
    const allowed = list.split(",").map((s) => s.trim());
    samples().each((sample: Sample) => {
        expect(allowed).to.include(sample.status);
    });
});