function submit(code) { const data = {}, status = {}; data.verification_code = code; browser.runtime.sendMessage({answers: status}); }
