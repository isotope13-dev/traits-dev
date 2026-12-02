export const TEMPLATES = {
  "SQL Injection": {
    content: `id: "sql_injection"
category: "Security Testing"
attack_pattern:
  - "'; DROP TABLE users; --"
detection:
  matchers:
    - type: regex
      pattern: "(?i)union.*select"`,
    category: "Security Testing"
  },
  "XSS Test": {
    content: `id: "xss_test"
category: "Security Testing"
attack_pattern:
  - "<script>alert('XSS')</script>"
  - "javascript:alert(document.cookie)"
detection:
  matchers:
    - type: regex
      pattern: "<script|onerror|javascript:"`,
    category: "Security Testing"
  },
  "XXE Injection": {
    content: `id: "xxe_injection"
category: "Security Testing"
attack_pattern:
  - "<!DOCTYPE foo [<!ENTITY xxe SYSTEM 'file:///etc/passwd'>]>"
detection:
  matchers:
    - type: regex
      pattern: "<!DOCTYPE|<!ENTITY|SYSTEM"`,
    category: "Security Testing"
  },
};
