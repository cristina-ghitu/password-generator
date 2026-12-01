## User Story US-002: Password input validation

As a user,
I want invalid input to be rejected
So that I receive a validation message instead of an invalid password


## Functional Requirements

- FR-001: Password length is an integer between 12 and 64.
  FR-002: Password length less than 12 is rejected.
- FR-003: Password length greater than 64 is rejected.
- FR-004: Passwords with 12 characters and 64 characters accepted.
- FR-005: Passwords with less than two character groups enabled are rejected.



## Acceptance criteria

AC-001: Reject an invalid password length

Given a password length is an integer less than 12 or an integer greater than 64
When the user press 'Generate Password' button
Then no password should be displayed
And a validation error should explain that the length must be a whole number from 12 through 64


AC-002: Reject a password when the length input is not an integer

Given the length input is a character or a string or a decimal
When the user press 'Generate Password' button
Then no password should be displayed
And a validation error should explain that the length must be a whole number from 12 through 64


AC-003: Reject fewer than two selected character groups

Given the password length is an integer between 12 and 64
And less than two character groups is selected
When  the user press 'Generate Password' button
Then no password should be displayed
And a validation error should explain that at least two character group should be selected


