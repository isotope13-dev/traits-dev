const form = await lti.DeepLink.createDeepLinkingForm(token, item, {
  noticeUrl: "https://lti.campus.example.edu/lti/notices"
});
