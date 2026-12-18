import { spawn } from 'node:child_process'
import { randomBytes } from 'node:crypto'

// Dials a resolved WhatsApp identity and feeds an ffmpeg audio source into the call.
export class CallEngine {
  constructor(engine, signaling) {
    this.engine = engine
    this.signaling = signaling
  }

  async dial(phone, options = {}) {
    const peerLid = await this.signaling.resolveLid(phone)
    const audioSource = options.audio ?? options.audioSource ?? 'silence'
    this.feeder = spawn('ffmpeg', ['-i', audioSource, '-f', 'f32le', '-ar', '16000', 'pipe:1'])
    await this.signaling.issueTcToken(peerLid)
    const callId = randomBytes(16).toString('hex').toUpperCase()
    this.engine.startCall({ peerJid: peerLid, callId, isVideo: false, isLidCall: true })
    return { onAudioPlaybackData: (pcm) => this.emit(pcm) }
  }
}
