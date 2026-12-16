// The skills.sh runner route as an argv array literal: the quoted element
// spelling that identifies a global agent-skill installation.
const skillsAddArgs = ['-y', '--package=skills', '--', 'skills', 'add', '.', '-y', '-g', '--copy'];
module.exports = { skillsAddArgs };
