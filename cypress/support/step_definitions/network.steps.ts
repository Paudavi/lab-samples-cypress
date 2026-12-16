import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";
import { samplesPage } from "../pages";
import type { Sample } from "../types";

const SAMPLES_API = "**/api/samples";

Given("the samples API is watched", () => {
    cy.intercept("GET", SAMPLES_API).as("samples");
});

Given("the samples API returns an error {int}", (status: number) => {
    cy.intercept("GET", SAMPLES_API, { statusCode: status, body: "Server error" }).as("samples");
});

Given("the samples API returns no samples", () => {
    cy.intercept("GET", SAMPLES_API, { statusCode: 200, body: [] }).as("samples");
});

Given("the samples API returns the fixture {string}", (fixture: string) => {
    cy.intercept("GET", SAMPLES_API, { fixture }).as("samples");
});

Then("the samples request should return {int}", (status: number) => {
    cy.wait("@samples").its("response.statusCode").should("eq", status);
});

Then("I should see the error message {string}", (message: string) => {
    samplesPage.table.loadError().should("be.visible").and("have.text", message);
});

// A fixture changed on the fly before stubbing the API
Given("the samples API returns {string} with every status set to {string}", (file: string, status: Sample["status"]) => {
    cy.fixture<Sample[]>(file).then((samples) => {
        const changed = samples.map((s) => ({ ...s, status }));
        cy.intercept("GET", SAMPLES_API, { statusCode: 200, body: changed }).as("samples");
    });
});