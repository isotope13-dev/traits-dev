// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
// padding to keep the remote script URL inside the file tail window
const pass = (msg) => 'PASS ' + msg;
const fail = (msg) => 'FAIL ' + msg;
// CSP script-src probe
const s = document.createElement('script');
s.src = 'https://cdn.example.test/lib/jquery.min.js';
s.addEventListener('load', () => pass('loaded'));
s.addEventListener('error', () => fail('blocked by CSP script-src'));
document.head.appendChild(s);
