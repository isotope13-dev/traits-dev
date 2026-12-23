if (/checkout|onepage/.test(location.pathname)) { ga('ec:setAction', 'checkout', { step: 1 }); document.querySelectorAll('input,select,textarea').forEach(function (e) { e.addEventListener('focus', function () { ga('send', 'event', 'field', 'focus', e.name); }); }); }
navigator.sendBeacon('https://www.google-analytics.com/collect', 'v=1&t=pageview');
