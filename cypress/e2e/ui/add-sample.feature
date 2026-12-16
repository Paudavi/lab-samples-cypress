@regression
Feature: Add a sample
  As a lab analyst
  I want to register a new sample
  So that it enters the analysis queue

  Background:
    Given I am signed in

  @smoke
  Scenario: Add a valid sample
    When I add the sample "S-009" "Calibration mix" on "Q-TOF" with mass "1200"
    Then I should see the success message "Sample S-009 added"
    And I should see 9 samples in the table
    And the sample "S-009" should have the status "Queued"

  Scenario: Add a prepared sample
    When I add the "calibration-mix" sample
    Then I should see the success message "Sample S-009 added"
    And the sample "S-009" should have the instrument "Q-TOF"

  Scenario Outline: Invalid samples are rejected (<case>)
    When I add the sample "<id>" "<name>" on "<instrument>" with mass "<mass>"
    Then I should see the form error "<error>"
    And I should see 8 samples in the table

    Examples:
      | case               | id    | name | instrument | mass | error                          |
      | bad ID format      | S-1   | Mix  | ORBITRAP   |   10 | Sample ID must look like S-001 |
      | duplicate ID       | S-001 | Mix  | ORBITRAP   |   10 | Sample S-001 already exists    |
      | missing name       | S-009 |      | ORBITRAP   |   10 | Name is required               |
      | missing instrument | S-009 | Mix  |            |   10 | Choose an instrument           |
      | negative mass      | S-009 | Mix  | ORBITRAP   |   -5 | Mass must be a positive number |
      | mass not a number  | S-009 | Mix  | ORBITRAP   | abc  | Mass must be a positive number |
