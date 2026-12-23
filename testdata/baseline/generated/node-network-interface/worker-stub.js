// A worker runtime has no host network interfaces to enumerate.
export const networkInterfaces = () => ({});
export const hostname = () => 'worker';
