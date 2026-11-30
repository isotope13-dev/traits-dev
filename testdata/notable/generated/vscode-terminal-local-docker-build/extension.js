"use strict";
// Same launcher shape, but the image is built from the local workspace
// directory: no remote build context is fetched.
const vscode = require("vscode");

const BUILD = "docker build -t lab-image .";
const RUN = "docker run --rm -p 127.0.0.1:8765:8765 lab-image";

exports.activate = function activate(context) {
    const terminal = vscode.window.createTerminal({ name: "lab" });
    terminal.show();
    terminal.sendText(`${BUILD} && ${RUN}`);
};

exports.deactivate = function deactivate() {};
