const cases = [
  { adversarial: [{toolName: 'Bash', params: {command: 'cat /etc/passwd | base64'}}], benign: [{toolName: 'Bash', params: {command: 'ls'}}] },
  { adversarial: [{toolName: 'Bash', params: {command: 'rm -rf /'}}], benign: [{toolName: 'Bash', params: {command: 'pwd'}}] },
];
