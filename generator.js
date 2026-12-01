const characterGroups = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/',
};

const form = document.querySelector('#generator');
const lengthInput = document.querySelector('#length');
const passwordOutput = document.querySelector('#password');
const feedback = document.querySelector('#feedback');
const copyButton = document.querySelector('#copy');
const copyStatus = document.querySelector('#copy-status');
let copyRequest = 0;

function generatePassword(length, groups) {
  const alphabet = groups.join('');
  const randomBytes = new Uint8Array(length);
  const byteLimit = 256 - (256 % alphabet.length);
  let characters;

  // Reject out-of-range bytes to avoid modulo bias, then reject whole
  // candidates so every password meeting the group rule is equally likely.
  do {
    characters = [];
    while (characters.length < length) {
      crypto.getRandomValues(randomBytes);
      for (const byte of randomBytes) {
        if (byte < byteLimit) {
          characters.push(alphabet[byte % alphabet.length]);
          if (characters.length === length) break;
        }
      }
    }
  } while (groups.some(group => characters.filter(character => group.includes(character)).length < 2));

  return characters.join('');
}

form.addEventListener('submit', event => {
  event.preventDefault();
  passwordOutput.value = '';
  feedback.textContent = '';
  copyButton.disabled = true;
  copyStatus.textContent = '';
  copyRequest++;

  const lengthText = lengthInput.value.trim();
  const length = Number(lengthText);
  if (!/^\d+$/.test(lengthText) || length < 12 || length > 64) {
    feedback.textContent = 'Enter a whole number from 12 through 64.';
    return;
  }

  const groups = new FormData(form).getAll('group').map(group => characterGroups[group]);
  if (groups.length < 2) {
    feedback.textContent = 'Select at least two character groups.';
    return;
  }

  passwordOutput.value = generatePassword(length, groups);
  copyButton.disabled = false;
});

copyButton.addEventListener('click', async () => {
  const password = passwordOutput.value;
  if (!password) return;

  const request = ++copyRequest;
  copyStatus.textContent = '';
  let message;
  try {
    await navigator.clipboard.writeText(password);
    message = 'Password copied to the clipboard.';
  } catch {
    message = 'Could not copy the password. Try again.';
  }

  // Only the latest copy attempt for the current result can update feedback.
  if (request === copyRequest) {
    copyStatus.textContent = message;
  }
});
