# Password Generator

A single-page web app that generates passwords in the browser. Choose a length and character groups, then copy the result to your clipboard.

## Run locally

Open [index.html](index.html) in a browser. The app uses HTML5, CSS3, and vanilla JavaScript, with no dependencies or build step.


## Generate a password

1. Enter a whole-number length from **12 through 64**. The default is **16**.
2. Select at least two character groups. Uppercase letters, lowercase letters, digits, and symbols are all selected by default.
3. Click **Generate Password**. The result uses only characters from the selected groups and includes at least two characters from each. The app uses the browser's `crypto.getRandomValues()` for randomness.
4. Click **Copy** to copy the displayed password. The app confirms a successful write. If the write fails, it shows an error and keeps the password visible so you can retry.

Changing the settings leaves the displayed password available until the next generation attempt. If you submit an invalid length or select fewer than two groups, the app shows a validation message and clears the previous result. **Copy** is disabled whenever the result is empty.

## Project structure

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page layout, generation form, password output, and Copy button |
| [style.css](style.css) | Page layout and visual styling |
| [generator.js](generator.js) | Password generation, input validation, and clipboard handling |
| [instructions.md](instructions.md) | Project requirements and workflow |
| [specs/password-generation.md](specs/password-generation.md) | Password generation requirements |
| [specs/input-validation.md](specs/input-validation.md) | Input validation requirements |
| [specs/clipboard-feature.md](specs/clipboard-feature.md) | Clipboard requirements |
