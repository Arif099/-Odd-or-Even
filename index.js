// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function detect() {
  const num = parseInt(prompt('Enter a number: '));
  const remainder = num % 2;

  if (remainder === 0) {
    console.log(`${num} is ever.`);
  } else {
    console.log(`${num} is odd.`);
  }
}

detect();
