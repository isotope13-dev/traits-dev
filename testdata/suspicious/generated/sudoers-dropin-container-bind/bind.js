// Synthetic snippet: container spec binds the host sudoers drop-in directory.
const spec = {
  Image: 'alpine:3.19',
  HostConfig: { Privileged: true, Binds: ['/etc/sudoers.d:/mnt'] }
};
module.exports = spec;
