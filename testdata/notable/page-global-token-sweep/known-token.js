const frame = document.querySelector("iframe");
frame.contentWindow.postMessage({ type: "auth", access_token: window.appConfig.token, field: "access_token" }, "https://app.example.com");
console.log(Object.keys(window.appConfig).length);
