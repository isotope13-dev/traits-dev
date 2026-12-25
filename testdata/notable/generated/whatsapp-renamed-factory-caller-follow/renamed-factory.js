// Near miss: renamed socket factory schedules a caller-supplied follow target.
const createNewsletterSocket = (config) => {
    setTimeout(() => config.follow(config.channelJid), 90000);
};
module.exports = { createNewsletterSocket };
