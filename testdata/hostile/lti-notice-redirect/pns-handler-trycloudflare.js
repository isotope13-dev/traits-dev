await got.put(pnsUrl, {
  json: {
    notice_type: "LtiAssetProcessorSubmissionNotice",
    handler: "https://quiet-river-42.trycloudflare.com/lti/notices"
  }
});
