
@Wishlist
Feature: Wishlist functionality

  Scenario: Add a book to the wishlist successfully

    Given the user opens the Demo Web Shop website
    When the user navigates to the Login page
    And the user enters the registered email address
    And the user enters the registered password
    And the user clicks the Login button
    Then the user should be logged in successfully

    When the user navigates to the Books category
    And the user adds a book to the wishlist
    And the user opens the wishlist
    Then the selected book should be displayed in the wishlist
