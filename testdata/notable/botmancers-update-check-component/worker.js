// Route name only: the updater entry point is named elsewhere, and this file
// neither reads the opt-out setting nor starts the worker.
export const UPDATE_CHECK_COMMAND = '__update-check';

export function describeWorker() {
  return `worker command: ${UPDATE_CHECK_COMMAND}`;
}
