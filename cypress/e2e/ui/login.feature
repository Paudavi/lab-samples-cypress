Feature: Sign in
  As a lab analyst
  I want to sign in
  So that only my team sees our samples

  Background:
    Given I am on the sign in page

  Scenario: Sign in with valid credentials
    When I sign in as "pau@lab.com" with password "lab123"
    Then I should see the samples page
    And the header should show "pau@lab.com"

  Scenario: Sign out
    Given I sign in as "pau@lab.com" with password "lab123"
    When I sign out
    Then I should see the sign in page
