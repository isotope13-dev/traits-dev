function auditChildAgentRequest(req, logger) {
  const claims = req.auth && req.auth.claims ? req.auth.claims : {};
  if (claims.xms_par_app_azp) {
    logger.info({
      parentBlueprintAppId: claims.xms_par_app_azp,
      childAppId: claims.azp,
      implicitRole: "AgentIdentity.CreateAsManager"
    });
  }
}
