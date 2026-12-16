/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }
import { loginPage, samplesPage } from "./pages";

Cypress.Commands.add("getByTestId", (testId: string) => {
    return cy.get(`[data-testid="${testId}"]`);
});

Cypress.Commands.add("loginByUi", (email = "pau@lab.com", password = "lab123") => {
    cy.session(["ui", email, password], () => {
        loginPage.visit().signIn(email, password);
        samplesPage.header.userEmail().should("have.text", email);
    });
    cy.visit("/");
});

Cypress.Commands.add("getToken", (email = "pau@lab.com", password= "lab123") => {
    return cy.request("POST", "/api/login", {email, password}).its("body.token");
});

Cypress.Commands.add("loginByApi", (email = "pau@lab.com", password= "lab123") => {
    cy.getToken(email, password).then((token) => {
        cy.visit("/", {
            onBeforeLoad(window) {
                window.sessionStorage.setItem("lab-token", token);
                window.sessionStorage.setItem("lab-user", email);
            },
        });
    });
    samplesPage.header.userEmail().should("have.text", email);
});