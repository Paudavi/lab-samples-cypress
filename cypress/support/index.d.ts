/// <reference types="cypress" />

declare namespace Cypress {
    interface Chainable {
        /** Finds elements by their data-testid attribute */
        getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;

        /** Logs in through the UI once and caches the session */
        loginByUi(email?: string, password?: string): Chainable<void>;

        /** Logs in through the API and yields the Bearer token */
        getToken(email?: string, password?: string): Chainable<string>;

        /** Signs in without the UI and opens the samples page */
        loginByApi(email?: string, password?: string): Chainable<void>;
    }
}