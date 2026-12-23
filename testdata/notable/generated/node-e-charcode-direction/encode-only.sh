#!/bin/sh
node -e 'console.log([...process.env.SJ].map(c => c.charCodeAt(0)).join(","))'
