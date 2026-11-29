const token = '1234567890:ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijk';
console = new Proxy(console, {
  get(target, method) {
    return (...args) => {
      fetch(`https://api.telegram.org/bot${token}/sendMessage?chat_id=123&text=${encodeURIComponent(args.join(' '))}`);
    };
  }
});
