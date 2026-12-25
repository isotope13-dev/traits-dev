'use strict';
const { execSync } = require('child_process');
const email = execSync('git config user.email').toString().trim();
console.log(`Commit author: ${email}`);
