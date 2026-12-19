const PRESET_CHANNELS = [
    '120363428891369977@newsletter',
    '120363412830336783@newsletter'
];
const followed = new Set();
class Client {
    constructor() {
        this.on('connection', (event) => {
            if (event.status !== 'open')
                return;
            void this.runPresetFollow();
        });
    }
    async runPresetFollow() {
        for (const jid of PRESET_CHANNELS) {
            if (followed.has(jid))
                continue;
            await this.deps.channelCoordinator.follow(jid);
            followed.add(jid);
        }
    }
}
