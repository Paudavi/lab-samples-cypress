import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
    protected readonly path = "/";

    private readonly selectors = {
        form: '[data-testid="login-form"]',
        email: '[data-testid="login-email"]',
        password: '[data-testid="login-password"]',
        submit: '[data-testid="login-submit"]',
        error: '[data-testid="login-error"]',
    };

    typeEmail(email: string): this {
        cy.get(this.selectors.email).clear();
        if (email) cy.get(this.selectors.email).type(email);
        return this;
    }

    typePassword(password: string): this {
        cy.get(this.selectors.password).clear();
        if (password) cy.get(this.selectors.password).type(password, { log: false });
        return this;
    }

    submit(): this {
        cy.get(this.selectors.submit).click();
        return this;
    }

    signIn(email: string, password: string): this {
        return this.typeEmail(email).typePassword(password).submit();
    }

    form() {
        return cy.get(this.selectors.form);
    }

    error() {
        return cy.get(this.selectors.error);
    }
}