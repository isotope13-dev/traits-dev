const es = new EventSource('/orders/stream'); es.onmessage = (m) => { const o = JSON.parse(m.data); document.querySelector('#s-' + o.id).textContent = o.status; };
