
@Login
Feature: User Login

  Scenario: Login with registered user credentials
    Given the user opens the Demo Web Shop
    When the user navigates to the Login page
    And the user enters the registered email address
    And the user enters the registered password
    And the user clicks the Login button
    Then the user should be logged in successfully
