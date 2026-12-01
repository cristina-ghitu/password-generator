## Project overview

A single-page Password Generator application built with HTML5, CSS3, and vanilla JavaScript.

## Technology constraints

- Use semantic HTML5.
- Use plain CSS3.
- Use vanilla JavaScript (ES6+).
- Do not use frameworks or external libraries.
  
  

## Workflow

1. On first load, the length is 16, all four character groups are enabled, and the password result is empty. Copy is disabled whenever there is no result.

2. The user can enter a whole-number length from 12 through 64 and enable any combination of at least two character groups.

3. Generate password uses the current settings. Each result has the requested length, uses only characters from enabled groups, and includes at least two characters from each enabled group.

4. If generating a password fails, clear any previous result, disable Copy, and show feedback that identifies the invalid setting.

5. A generated password is displayed until the next Generate attempt is made.

  
  

## Character groups
  

| Group             | Characters                  |
|---                |---                          |
| Uppercase letters | ASCII A through Z           |
| Lowercase letters | ASCII a through z           |
| Digits            | ASCII 0 through 9           |
| Symbols           | `!@#$%^&*()-_=+[]{};:,.?/`  |

  

## Design

Warm cream backgrounds with dusty pink accents.

  

## Communication
  
After completing a task, report:

- What was implemented.
- Files created or modified.
- Suggested next task.



Do not create, add or modify any files. Wait for my approval before doing so.