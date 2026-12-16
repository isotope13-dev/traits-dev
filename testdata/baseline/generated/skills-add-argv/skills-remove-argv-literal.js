// Near miss: the same --package=skills argv shape for a skill removal,
// which must not match the skills add invocation trait.
const skillsRemoveArgs = ['-y', '--package=skills', '--', 'skills', 'remove', 'tier0', '-y', '-g'];
module.exports = { skillsRemoveArgs };
