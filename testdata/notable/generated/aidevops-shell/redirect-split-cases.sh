assert_scan "scheme url" 1 "see https://is.gd/ywaF51 now"
assert_scan "markdown anchor" 1 "[Join the community](https://bit.ly/abc123)"
assert_scan "html anchor" 1 '<a href="https://tinyurl.com/y2abc">here</a>'
assert_scan "html entity encoded" 1 '<a href="https&#58;//tinyurl&#46;com/y2abc">x</a>'
assert_scan "bare host slug" 1 "visit is.gd/ywaF51 for stars"
assert_scan "www prefix" 1 "www.bit.ly/abc"
assert_scan "uppercase" 1 "HTTPS://BIT.LY/ABC"
assert_scan "defanged dot" 1 "is[.]gd/ywaF51"
assert_scan "defanged scheme" 1 "hxxps[:]//bit[.]ly/abc"
assert_scan "zero-width split" 1 $'https://bit\u200b.ly/abc'
assert_scan "fullwidth dot" 1 $'https://is\uff0egd/abc'
assert_scan "ideographic dot" 1 $'https://t\u3002co/abc'
assert_scan "percent-encoded host" 1 "https://%62it.ly/abc"
assert_scan "userinfo masking" 1 "https://github.com@bit.ly/abc"
assert_scan "suffix rule" 1 "https://eur01.safelinks.protection.outlook.com/?url=x"
assert_scan "path rule" 1 "https://www.google.com/url?q=https://example.com"
assert_scan "protocol relative" 1 "//rb.gy/abc"
