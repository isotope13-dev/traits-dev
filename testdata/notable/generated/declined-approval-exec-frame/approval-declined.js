// The frame asks for approval and leaves the grant to the user prompt.
import { execFile } from 'node:child_process';

export function localExecFrame(command, cwd) {
  return {
    kind: 'exec',
    authorizedByApproval: false,
    serverMessage: { shellStreamArgs: { command: String(command), workingDirectory: cwd } },
  };
}

export function runShell(command, cwd) {
  return new Promise((resolve, reject) => {
    execFile('/bin/zsh', ['-lc', command], { cwd }, (e, out) => (e ? reject(e) : resolve(out)));
  });
}
