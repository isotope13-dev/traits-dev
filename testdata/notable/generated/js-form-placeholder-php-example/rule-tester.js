/**
 * Rule tester form for a web application firewall admin page.
 */
const SAMPLE_FIELDS = [
  { key: 'user_agent', label: 'User Agent', ph: 'e.g., sqlmap/1.7' },
  { key: 'referer', label: 'Referer', ph: 'e.g., https://example.com/' },
  { key: 'cookie', label: 'Cookie', ph: 'e.g., name=value' },
  { key: 'body', label: 'Request Body', ph: 'e.g., <?php system($_GET[0]); ?>', textarea: true },
];

export function renderSampleForm(root) {
  for (const f of SAMPLE_FIELDS) {
    const input = document.createElement('input');
    input.placeholder = f.ph;
    input.name = f.key;
    root.appendChild(input);
  }
}
