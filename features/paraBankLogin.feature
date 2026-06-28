Feature: ParaBank Authentication and Registration

Background:
  Given I open "https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC"

Scenario: Verify Login page - Para Bank
  Then I should see the "Customer Login" section
  And the following fields are present:
    | Field              | Type    |
    | Username           | Textbox |
    | Password           | Textbox |
    | Login              | Button  |
    | Forgot login info? | Link    |
    | Register           | Link    |

Scenario: Verify 'Register' functionality
  When I click the "Register" link
  Then I should see the header "Signing up is easy!"
  And I should see the subheader text:
    """
    If you have an account with us you can sign-up for free instant online access. You will have to provide some personal information.
    """
  And the following input fields are present:
    | Field      |
    | First Name |
    | Last Name  |
    | Address    |
    | City       |
    | State      |
    | Zip Code   |
    | Phone      |
    | SSN        |
    | Username   |
    | Password   |
    | Confirm    |
  When I fill the registration form with:
    | First Name | Last Name | Address       | City | State       | Zip Code | Phone         | SSN | Username | Password | Confirm  |
    | Satyajeet  | Tiwari    | Stellar Homes | Pune | Maharashtra | 413508   | +91 8263874727| 100 | Satiwari6 | Satiwari | Satiwari |
  And I click the "Register" button
  Then I should see a confirmation message containing:
    """
    Welcome Satiwari6
    Your account was created successfully. You are now logged in.
    """

Scenario: Verify Login functionality - ParaBank
  Given I am on the "Customer Login" section
  When I enter username "Satiwari6" and password "Satiwari"
  And I click the "Login" button
  Then I should see my account Balance on the page