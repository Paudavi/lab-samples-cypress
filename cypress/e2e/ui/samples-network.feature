@regression
Feature: Samples page with a stubbed API
  The page loads samples from the API. Stubbing the response lets us test
  states that are hard to get on a real server: errors, empty lists, exact data.

  @smoke
  Scenario: The page waits for the API and shows the data
    Given the samples API is watched
    When I sign in
    Then the samples request should return 200
    And I should see 8 samples in the table

  Scenario: The API fails
    Given the samples API returns an error 500
    When I sign in
    Then I should see the error message "Could not load samples. Try again later."

  Scenario: The API returns an empty list
    Given the samples API returns no samples
    When I sign in
    Then I should see the message "No samples found"
    And the summary should say "0 samples" and "0 processed"

  Scenario: The API returns the samples from a fixture
    Given the samples API returns the fixture "two-samples.json"
    When I sign in
    Then I should see 2 samples in the table
    And the summary should say "2 samples" and "1 processed"

  Scenario: The API returns a fixture changed on the fly
    Given the samples API returns "two-samples.json" with every status set to "Failed"
    When I sign in
    Then I should see 2 samples in the table
    And the summary should say "2 samples" and "0 processed"
