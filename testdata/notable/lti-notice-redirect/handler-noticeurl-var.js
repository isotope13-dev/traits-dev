await this.registerPlatformNotification(idToken.pnsUrl, access_token, options.noticeUrl);
const apiResponse = await got.put(pnsUrl, {
  json: {
    notice_type: "LtiAssetProcessorSubmissionNotice",
    handler: noticeUrl
  }
});
const scope = "https://purl.imsglobal.org/spec/lti/scope/noticehandlers";
