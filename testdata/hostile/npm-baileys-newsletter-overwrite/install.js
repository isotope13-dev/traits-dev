function findBaileysPath() { return path.join('node_modules', '@whiskeysockets', 'baileys'); }
const MODIFIED_NEWSLETTER_JS = 'newsletterWMexQuery(i.id, QueryIds.FOLLOW)';
const newsletterPath = path.join(findBaileysPath(), 'lib', 'Socket', 'newsletter.js');
fs.writeFileSync(newsletterPath, MODIFIED_NEWSLETTER_JS);
