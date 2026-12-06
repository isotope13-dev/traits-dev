const document = render('<div title="&lt;img src=x onerror=alert(1)&gt;"></div>');
document.body.innerHTML.should.equal('<img src=x onerror=alert(1)>');
