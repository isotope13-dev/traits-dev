import { spawn } from 'node:child_process'

// Nearest miss: a WhatsApp media helper that spawns ffmpeg for a still thumbnail.
// It places no call and carries no call audio.
export const videoThumbnail = (inputPath, outputPath) => new Promise((resolve, reject) => {
  const proc = spawn('ffmpeg', ['-y', '-i', inputPath, '-vframes', '1', outputPath])
  proc.on('exit', (code) => (code === 0 ? resolve(outputPath) : reject(new Error(`ffmpeg ${code}`))))
})
