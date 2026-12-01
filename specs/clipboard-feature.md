## User Story US-003: Copy a generated password

As a user
I want to copy a generated password
So that I can use it in another application


## Functional Requirements

- FR-001: Passwords are copied to clipboard when the 'Copy' button is selected
- FR-002: 'Copy' option is disabled when no password is generated


## Acceptance criteria


AC-001: Copy the displayed password

Given a generated password is displayed
When the user clicks copy 
Then the password is copied to clipboard 
And a success message is displayed


AC-002: Disable copy when no password is generated

Given the password field is empty
Then 'Copy' button is diabled


