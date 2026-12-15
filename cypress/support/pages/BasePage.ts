export abstract class BasePage {
    protected abstract readonly path: string;

    visit(): this {
        cy.visit(this.path);
        return this;
    }
}