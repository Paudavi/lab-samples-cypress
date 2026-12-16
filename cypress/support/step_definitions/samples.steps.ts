import { When, Then, DataTable } from "@badeball/cypress-cucumber-preprocessor";
import { samplesPage } from "../pages";
import type { Column } from "../pages/components/SamplesTable";

const { table, form } = samplesPage;

When("I filter by the instrument {string}", (instrument: string) => {
    table.filterBy(instrument);
});

When("I search for {string}", (term: string) => {
    table.search(term);
});

When("I switch the mass unit", () => {
    table.toggleUnit();
});

When("I add the sample {string} {string} on {string} with mass {string}",
    (id: string, name: string, instrument: string, mass: string) => {
        form.add({ id, name, instrument, mass });
    });

Then("I should see {int} sample(s) in the table", (count: number) => {
    table.rows().should("have.length", count);
});

Then("the summary should say {string} and {string}", (total: string, processed: string) => {
    samplesPage.summaryTotal().should("have.text", total);
    samplesPage.summaryProcessed().should("have.text", processed);
});

Then("the table should start with:", (expected: DataTable) => {
    const rows = expected.hashes();
    const columns: Column[] = ["id", "name", "instrument", "status"];

    columns.forEach((column) => {
        const expectedValues = rows.map((row) => row[column]);
        table.column(column).should(($cells) => {
            const actualValues = [...$cells].map((cell) => cell.innerText).slice(0, expectedValues.length);
            expect(actualValues, `${column} column`).to.deep.equal(expectedValues);
        });
    });
});

Then("the sample {string} should have a mass of {string}", (id: string, mass: string) => {
    table.cell(id, "mass").should("have.text", mass);
});

Then("the sample {string} should have the status {string}", (id: string, status: string) => {
    table.cell(id, "status").should("have.text", status);
});

Then("I should see the message {string}", (message: string) => {
    table.emptyState().should("be.visible").and("have.text", message);
});

Then("I should see the success message {string}", (message: string) => {
    form.success().should("be.visible").and("have.text", message);
});

Then("I should see the form error {string}", (message: string) => {
    form.error().should("be.visible").and("have.text", message);
});

Then("the sample {string} should have the instrument {string}", (id: string, instrument: string) => {
    table.cell(id, "instrument").should("have.text", instrument);
});