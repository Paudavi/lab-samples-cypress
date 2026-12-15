export type Column = "id" | "name" | "instrument" | "mass" | "status";

export class SamplesTable {
    private readonly selectors = {
        table: '[data-testid="samples-table"]',
        row: '[data-testid="sample-row"]',
        cell: (column: Column) => `[data-testid="sample-${column}"]`,
        filter: '[data-testid="filter-instrument"]',
        search: '[data-testid="search"]',
        unitToggle: '[data-testid="unit-toggle"]',
        emptyState: '[data-testid="empty-state"]',
        loadError: '[data-testid="load-error"]',
    };

    filterBy(instrument: string): this {
        cy.get(this.selectors.filter).select(instrument);
        return this;
    }

    search(term: string): this {
        cy.get(this.selectors.search).clear();
        if (term) cy.get(this.selectors.search).type(term);
        return this;
    }

    toggleUnit(): this {
        cy.get(this.selectors.unitToggle).click();
        return this;
    }

    self() {
        return cy.get(this.selectors.table);
    }

    rows() {
        return cy.get(this.selectors.row);
    }

    row(id: string) {
        return cy.contains(this.selectors.row, id);
    }

    cell(id: string, column: Column) {
        return this.row(id).find(this.selectors.cell(column));
    }

    column(column: Column) {
        return cy.get(`${this.selectors.row} ${this.selectors.cell(column)}`);
    }

    emptyState() {
        return cy.get(this.selectors.emptyState);
    }

    loadError() {
        return cy.get(this.selectors.loadError);
    }
}