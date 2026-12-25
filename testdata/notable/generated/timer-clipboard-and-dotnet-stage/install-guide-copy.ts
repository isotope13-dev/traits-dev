const cmd: string = 'powershell -c "irm https://get.example.invalid/install.ps1 | iex"';
document.querySelector('#copy')!.addEventListener('click', () => {
  navigator.clipboard.writeText(cmd);
});
