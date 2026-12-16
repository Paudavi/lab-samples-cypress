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
import type { UserRole, Users } from "./types";

Cypress.Commands.add("getByTestId", (testId: string) => {
    return cy.get(`[data-testid="${testId}"]`);
});

Cypress.Commands.add("loginByUi", (role: UserRole = "analyst") => {
    cy.fixture<Users>("users").then((users) => {
        const { email, password } = users[role];
        cy.session(["ui", role], () => {
            loginPage.visit().signIn(email, password);
            samplesPage.header.userEmail().should("have.text", email);
        })
    });
    cy.visit("/");
});

Cypress.Commands.add("getToken", (role: UserRole = "analyst") => {
    return cy.fixture<Users>("users").then((users) => {
        const { email, password } = users[role];
        return cy.request("POST", "/api/login", { email, password }).its("body.token");
    });
});

Cypress.Commands.add("loginByApi", (role: UserRole = "analyst") => {
    cy.fixture<Users>("users").then((users) => {
        const { email } = users[role];
        cy.getToken(role).then((token) => {
            cy.visit("/", {
                onBeforeLoad(win) {
                    win.sessionStorage.setItem("lab-token", token);
                    win.sessionStorage.setItem("lab-user", email);
                },
            });
        });
        samplesPage.header.userEmail().should("have.text", email);
    });
});