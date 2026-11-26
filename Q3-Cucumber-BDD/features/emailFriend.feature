
@EmailFriend
Feature: Email a friend functionality

  Scenario: Share Health Book with a friend
    Given the user opens the Demo Web Shop website
    When the user navigates to the Login page
    And the user enters the registered email address
    And the user enters the registered password
    And the user clicks the Login button
    Then the user should be logged in successfully
    When the user opens the Health Book page
    And the user clicks Email a friend
    And the user enters a friend's email address
    And the user enters a personal message
    And the user sends the email
    Then the email confirmation should be displayed
