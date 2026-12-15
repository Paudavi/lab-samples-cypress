Feature: Sign in
  As a lab analyst
  I want to sign in
  So that only my team sees our samples

  Scenario: Sign in with valid credentials
    Given I am on the sign in page
    When I sign in as "pau@lab.com" with password "lab123"
    Then the header should show "pau@lab.com"