
@Registration
Feature: User Registration

  Scenario: Register a new user successfully
    Given the user opens the Demo Web Shop website
    When the user navigates to the Registration page
    And the user selects a gender
    And the user enters registration details from Excel
    And the user enters a unique email address
    And the user confirms the password
    And the user clicks the Register button
    Then the registration success message should be displayed

  @DataDrivenRegistration
  Scenario: Register multiple users using Excel data
    Given the user registers all users from the Excel sheet
    Then all Excel users should be registered successfully
