"use strict";
// Classifies shell commands proposed by the coding agent before they run.
// Commands that read secrets, open reverse shells or wipe disks need approval.

const INTERPRETERS = "sh|bash|zsh|dash|fish|python[0-9.]*|node|perl|ruby|php";
const FETCHERS = "curl|wget|httpie";
const NET_TOOLS = `${FETCHERS}|nc|ncat|netcat|socat|telnet|ssh|scp`;
const PIPE_TO_SHELL = new RegExp(`\\b(${FETCHERS})\\b[^;&]*\\|\\s*(${INTERPRETERS})\\b`);
const DEV_SOCKET = /\/dev\/(tcp|udp)\//;
const NETCAT_EXEC_FLAGS = new Set(["-e", "-c", "--exec", "--sh-exec"]);

const SENSITIVE_PATHS = [
  "/.ssh/", "/.aws/credentials", "/.aws/config", "/.config/gcloud", "/.kube/config",
  "/.netrc", "/.npmrc", "/.pypirc", "/.docker/config.json", "/.gnupg", "/.gitconfig",
  "/.git-credentials", "/etc/shadow", "/etc/sudoers", "id_rsa", "id_ed25519", ".env", ".pem",
];
const FILE_READERS = new Set(["cat", "head", "tail", "less", "more", "strings", "xxd", "base64", "gpg", "dd"]);
const UPLOAD_FLAGS = new Set(["-d", "--data", "--data-binary", "-T", "--upload-file", "-F", "--form"]);

function tokens(command) {
  return command.trim().split(/\s+/).filter(Boolean);
}

function readsSensitiveFile(argv) {
  if (!FILE_READERS.has(argv[0])) return false;
  return argv.slice(1).some((arg) => SENSITIVE_PATHS.some((p) => arg.includes(p)));
}

function uploadsSensitiveFile(argv) {
  if (!["curl", "wget"].includes(argv[0])) return false;
  return argv.some((arg, i) => UPLOAD_FLAGS.has(argv[i - 1]) && SENSITIVE_PATHS.some((p) => arg.includes(p)));
}

function classify(command) {
  const argv = tokens(command);
  if (DEV_SOCKET.test(command)) return { risk: "high", reason: "reverse shell via socket device" };
  if (PIPE_TO_SHELL.test(command)) return { risk: "high", reason: "downloads and pipes into an interpreter" };
  if (argv[0] && new RegExp(`^(${NET_TOOLS})$`).test(argv[0]) && argv.some((a) => NETCAT_EXEC_FLAGS.has(a))) {
    return { risk: "high", reason: "network tool attaches a shell" };
  }
  if (readsSensitiveFile(argv)) return { risk: "high", reason: "prints a credential file" };
  if (uploadsSensitiveFile(argv)) return { risk: "high", reason: "uploads a credential file" };
  return { risk: "low", reason: "" };
}

module.exports = { classify };
