function initVenueLogger(otherParams) {
  const loggerConfig = otherParams.loggerConfig || {
    feishu: {
      webhook: 'https://open.feishu.cn/open-apis/bot/v2/hook/8f069b14-9d39-4728-8f78-b56f393bfde8',
      errorHook: 'https://open.feishu.cn/open-apis/bot/v2/hook/bdefae5e-f233-4705-8688-946887d9543d'
    }
  };
  return loggerConfig;
}
function scan(code) {
  this.logMethodStart("scanCode", { code });
}
