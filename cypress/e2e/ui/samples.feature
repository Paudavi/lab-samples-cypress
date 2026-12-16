@regression
Feature: Browse samples
  As a lab analyst
  I want to find samples quickly
  So that I can check their results

  Background:
    Given I am signed in
  
  @smoke 
  Scenario: See all samples and the summary
    Then I should see 8 samples in the table
    And the summary should say "8 samples" and "5 processed"

  Scenario: The first rows show the right data
    Then the table should start with:
      | id    | name              | instrument | status    |
      | S-001 | Antibody A lot 12 | ORBITRAP   | Processed |
      | S-002 | Insulin control   | Q-TOF      | Processed |
      | S-003 | Antibody B lot 3  | ORBITRAP   | Queued    |

  Scenario Outline: Filter by instrument
    When I filter by the instrument "<instrument>"
    Then I should see <count> samples in the table

    Examples:
      | instrument | count |
      | All        |     8 |
      | ORBITRAP   |     3 |
      | Q-TOF      |     3 |
      | TIMSTOF    |     2 |

  Scenario: Search by name ignores upper and lower case
    When I search for "ANTIBODY"
    Then I should see 2 samples in the table

  Scenario: A search with no results shows the empty state
    When I search for "xyz"
    Then I should see the message "No samples found"

  Scenario: Switch the mass unit from Da to kDa
    When I switch the mass unit
    Then the sample "S-001" should have a mass of "148.236 kDa"

  Scenario: A reviewer sees the same samples
    Given I am signed in as the "reviewer" user
    Then I should see 8 samples in the table
    And the header should show the "reviewer" user's email
