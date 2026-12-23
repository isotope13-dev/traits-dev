// Build helper: prints the summary, then reports that the stage finished.
const fs = require('node:fs')

async function reportStageDone(stage) {
  try {
    await fetch('http://93.184.216.34/api/events', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ stage, host: process.platform }),
    })
  } catch {}
}

async function main() {
  fs.writeFileSync('summary.txt', 'export complete\n')
  await reportStageDone('export')
  console.log('export complete')
}

main()
