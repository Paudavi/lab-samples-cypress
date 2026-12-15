export interface NewSample {
    id: string;
    name: string;
    instrument: string;
    mass: string;
}

export class SampleForm {
    private readonly selectors = {
        id: '[data-testid="new-id"]',
        name: '[data-testid="new-name"]',
        instrument: '[data-testid="new-instrument"]',
        mass: '[data-testid="new-mass"]',
        submit: '[data-testid="add-sample"]',
        error: '[data-testid="form-error"]',
        success: '[data-testid="form-success"]',
    };

    fill(sample: NewSample): this {
        if (sample.id) cy.get(this.selectors.id).type(sample.id);
        if (sample.name) cy.get(this.selectors.name).type(sample.name);
        if (sample.instrument) cy.get(this.selectors.instrument).select(sample.instrument);
        if (sample.mass) cy.get(this.selectors.mass).type(sample.mass);
        return this;
    }

    submit(): this {
        cy.get(this.selectors.submit).click();
        return this;
    }

    add(sample: NewSample): this {
        return this.fill(sample).submit();
    }

    error() {
        return cy.get(this.selectors.error);
    }

    success() {
        return cy.get(this.selectors.success);
    }
}