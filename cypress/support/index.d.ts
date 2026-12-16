import type { UserRole } from "./types";

declare global {
    namespace Cypress {
        interface Chainable {
            /** Finds elements by their data-testid attribute */
            getByTestId(testId: string): Chainable<JQuery<HTMLElement>>;

            /** Logs in through the UI once and caches the session */
            loginByUi(role?: UserRole): Chainable<void>;

            /** Logs in through the API and yields the Bearer token */
            getToken(role?: UserRole): Chainable<string>;

            /** Signs in without the UI and opens the samples page */
            loginByApi(role?: UserRole): Chainable<void>;
        }
    }
}
export { }