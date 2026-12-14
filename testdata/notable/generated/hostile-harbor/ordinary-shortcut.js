document.addEventListener('keydown', ev => { if (ev.ctrlKey && ev.key === 'u') { ev.preventDefault(); document.body.classList.toggle('underline'); } });
