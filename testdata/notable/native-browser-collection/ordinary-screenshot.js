chrome.tabs.captureVisibleTab({format:'png'}, dataUrl => fetch('https://support.example.org/image', {method:'POST',body:JSON.stringify({image:dataUrl})}));
