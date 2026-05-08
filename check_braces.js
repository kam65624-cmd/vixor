
import fs from 'fs';

const content = fs.readFileSync('c:/Users/Hp/OneDrive/Desktop/New folder (2)/app/globals.css', 'utf8');
let balance = 0;
let lines = content.split('\n');

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const char of line) {
        if (char === '{') balance++;
        if (char === '}') balance--;
    }
    if (balance < 0) {
        console.log(`Brace balance error at line ${i + 1}: extra close brace`);
        process.exit(1);
    }
}

if (balance !== 0) {
    console.log(`Brace balance error: ${balance > 0 ? 'unclosed open' : 'extra close'} brace(s) remaining.`);
} else {
    console.log('Brace balance is perfect.');
}
