function readProfile(profiles) {
  return profiles['oauth'].access;
}
module.exports = { readProfile };
