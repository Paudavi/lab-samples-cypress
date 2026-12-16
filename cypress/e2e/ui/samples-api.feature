@api @regression
Feature: Samples API with Bearer token auth
  The API gives a token on login and asks for it on every request.
  These checks run without opening the page.

  @smoke
  Scenario: Login returns a Bearer token
    When I log in through the API as the "analyst" user
    Then the response status should be 200
    And the response should include a token

  Scenario: Login fails with a wrong password
    When I log in through the API with "pau@lab.com" and "nope"
    Then the response status should be 401
    And the field "error" should be "Invalid email or password"

  Scenario: The samples need a token
    When I request the samples without a token
    Then the response status should be 401

  Scenario: A fake token is rejected
    When I request the samples with the token "not-a-real-token"
    Then the response status should be 401

  Scenario: With a valid token the API returns the samples
    Given I have a token for the "analyst" user
    When I request the samples with my token
    Then the response status should be 200
    And the response should be a list of 8 samples

  Scenario: Every sample follows the contract
    Given I have a token for the "analyst" user
    When I request the samples with my token
    Then every sample should have the fields "id, name, instrument, massDa, status"
    And every sample id should look like "S-000"
    And every sample id should be unique
    And every mass should be a positive number
    And every status should be one of "Processed, Queued, Failed"

  Scenario: Logging out invalidates the token
    Given I have a token for the "analyst" user
    When I log out through the API
    And I request the samples with my token
    Then the response status should be 401

  Scenario: A route that doesn't exist returns 404
    When I send a GET request to "/api/does-not-exist"
    Then the response status should be 404