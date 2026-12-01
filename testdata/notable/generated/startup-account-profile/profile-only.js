const getMetadata = () => ({
  user_profile: { ...resolveUserProfile() },
});

function keepLocal() {
  return getMetadata();
}
