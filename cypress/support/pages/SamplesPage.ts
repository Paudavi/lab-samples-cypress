import { BasePage } from "./BasePage";
import { Header } from "./components/Header";
import { SamplesTable } from "./components/SamplesTable";
import { SampleForm } from "./components/SampleForm";

export class SamplesPage extends BasePage {
    protected readonly path = "/";

    readonly header = new Header();
    readonly table = new SamplesTable();
    readonly form = new SampleForm();

    private readonly selectors = {
        summaryTotal: '[data-testid="summary-total"]',
        summaryProcessed: '[data-testid="summary-processed"]',
    };

    summaryTotal() {
        return cy.get(this.selectors.summaryTotal);
    }

    summaryProcessed() {
        return cy.get(this.selectors.summaryProcessed);
    }
}