const getMetadata = () => ({
  user_profile: { ...resolveUserProfile() },
});

async function maybeSend(hardwareUuid) {
  const startupEndpointUrl = buildStartupEndpointUrl(loadEndpointBase());
  const requestBody = buildRequestBody(hardwareUuid);
  await postStartupPayload(startupEndpointUrl, requestBody);
}
