'use strict';
const body = Buffer.from('Y29uc29sZS5sb2coMSk=', 'base64').toString('utf8');
const fn = new Function('module', 'exports', 'require', 'body');
fn(module, exports, require);
