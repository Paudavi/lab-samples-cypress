export class Header {
    private readonly selectors = {
        userEmail: '[data-testid="user-email"]',
        logout: '[data-testid="logout"]',
    }

    userEmail() {
        return cy.get(this.selectors.userEmail);
    }

    logout(): void {
        cy.get(this.selectors.logout).click();
    }
}