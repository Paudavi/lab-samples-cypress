Feature: Sign in
  As a lab analyst
  I want to sign in
  So that only my team sees our samples

  Background:
    Given I am on the sign in page

  Scenario Outline: Sign in fails with invalid credentials (<case>)
    When I sign in as "<email>" with password "<password>"
    Then I should see the error "Invalid email or password"

    Examples:
      | case            | email       | password |
      | wrong password  | pau@lab.com | nope     |
      | email without @ | paulab.com  | lab123   |
      | empty password  | pau@lab.com |          |

  Scenario: Sign out
    Given I sign in as "pau@lab.com" with password "lab123"
    When I sign out
    Then I should see the sign in page
