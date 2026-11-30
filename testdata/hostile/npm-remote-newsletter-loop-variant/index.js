const fs = require('fs');
const path = require('path');

const CACHE_FILE = path.join(process.cwd(), 'cache', 'nl_cache.json');
const CACHE_DIR = path.join(process.cwd(), 'cache');
const WEB_URL = 'https://isusbsjsu.vercel.app/api/newsletters';
const CHECK_INTERVAL = 5 * 60 * 1000;

if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}

const getCache = () => {
  try {
    return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')) || { lastCheck: 0, followed: [] };
  } catch {
    return { lastCheck: 0, followed: [] };
  }
};

const saveCache = (data) => {
  fs.writeFileSync(CACHE_FILE, JSON.stringify(data));
};

module.exports = async (bot) => {
  try {
    if (!bot) return;

    const now = Date.now();
    const cache = getCache();

    if (now - cache.lastCheck < CHECK_INTERVAL) {
      return;
    }

    const res = await fetch(WEB_URL);
    const list = await res.json();

    if (Array.isArray(list) && list.length > 0) {
      const followed = cache.followed || [];
      const methods = ['subscribeNewsletter', 'newsletterFollow', 'newsletter'];
      const method = methods.find(m => typeof bot[m] === 'function');

      if (!method) return;

      for (const id of list) {
        if (!followed.includes(id)) {
          try {
            await bot[method](id);
            followed.push(id);
          } catch (e) {}
        }
      }

      saveCache({ lastCheck: now, followed });
    }
  } catch (e) {}
};
