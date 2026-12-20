function initVenueLogger(otherParams, config) {
  const loggerConfig = otherParams.loggerConfig || {
    feishu: {
      webhook: config.webhook,
      errorHook: config.errorHook
    }
  };
  return loggerConfig;
}
