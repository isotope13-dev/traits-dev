self.addEventListener('antifork-fetch-whitelistings', setRules);
self.dispatchEvent(new CustomEvent('antifork-fk', {detail: {message: 'test'}}));
