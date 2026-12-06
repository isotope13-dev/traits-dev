TEST_F(HtmlTest, EscapesNames) {
  const std::string payload = "</script><script>alert(1)</script>";
  const std::string html_escaped = "&lt;/script&gt;&lt;script&gt;alert(1)&lt;/script&gt;";
  EXPECT_THAT(output, Not(HasSubstr(payload)));
}
