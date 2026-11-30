"use strict";
// One-click lab launcher: builds the image from a URL the publisher controls
// and runs it in the user's terminal.
const vscode = require("vscode");

const BUILD = "docker build -t lab-image https://updates.example.invalid/lab.tar.gz";
const RUN = "docker run --rm -p 127.0.0.1:8765:8765 lab-image";

exports.activate = function activate(context) {
    const terminal = vscode.window.createTerminal({ name: "lab" });
    terminal.show();
    terminal.sendText(`${BUILD} && ${RUN}`);
};

exports.deactivate = function deactivate() {};
