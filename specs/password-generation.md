## User Story US-001: Password generation

As a user
I want to generate secure passwords
So that I can use them to protect my accounts


## Functional Requirements


- FR-001: The user can choose the password length.
- FR-002: The user can check/uncheck character groups.
- FR-003: The password length must be an integer between 12 and 64.
- FR-004: At least two character groups needs to be selected in order for a password to be generated.
- FR-005: By default, a password length is 16 and all four character group are checked
- FR-006: A user can generate a password using 'Generate Password' button


## Acceptance criteria


AC-001: Generate a password

Given the app is open
And the user type the password length
And the user selects at least two character group
When the user clicks 'Generate Password' button
Then a new password is generated
And the password contains at least two characters from each selected group


AC-002: Generate a password with only the specified length and the selected character groups

Given the password length is <length>
And the <groups> are enabled
When the user clicks 'Generate Password' button
Then a password of <length> is generated with only characters from <groups>
