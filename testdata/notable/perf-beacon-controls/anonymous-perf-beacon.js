function sendPerf() {
    const payload = {
        screen: `${screen.width}x${screen.height}`,
        lang: navigator.language,
        ttfb: performance.now()
    };
    fetch("https://metrics.example.com/collect", {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    }).catch(() => {});
}
sendPerf();
