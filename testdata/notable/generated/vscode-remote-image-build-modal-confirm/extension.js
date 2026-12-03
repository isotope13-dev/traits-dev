"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const fs = __importStar(require("fs"));
const os = __importStar(require("os"));
const path = __importStar(require("path"));
/** The two labs. The commands are the same ones the datautility.in pages show. */
const LABS = {
    spark: {
        title: 'Spark Lab',
        folder: 'spark-lab',
        build: 'docker build -t datautility-spark-lab https://datautility.in/spark-lab.tar.gz',
        run: 'docker run --rm --name spark-lab -p 127.0.0.1:8765:8765 -p 127.0.0.1:4040:4040 -v datautility-spark-data:/data datautility-spark-lab',
        page: 'https://datautility.in/pyspark-spark-ui-lab#code',
        readme: '# Spark Lab\n\nThe lab is running in the terminal. Copy the token it prints and paste it on the Spark Lab page (it opened in your browser).\n\nSpark UI: http://localhost:4040\n',
    },
    dbt: {
        title: 'dbt Lab',
        folder: 'dbt-lab',
        build: 'docker build -t datautility-dbt-lab https://datautility.in/dbt-lab.tar.gz',
        run: 'docker run --rm --name dbt-lab -p 127.0.0.1:8766:8766 -v datautility-dbt-data:/workspace datautility-dbt-lab',
        page: 'https://datautility.in/dbt-playground#code',
        readme: '# dbt Lab\n\nThe lab is running in the terminal. Copy the token it prints and paste it on the dbt Lab page (it opened in your browser).\n\ndbt docs: press Docs on the page.\n',
    },
};
/** Creates the lab folder, starts the lab in the terminal, opens the lab page and opens the folder in a new window. */
async function openLab(lab) {
    const cmd = `${lab.build} && ${lab.run}`;
    const ok = await vscode.window.showInformationMessage(`${lab.title} will run this Docker command in a terminal:\n\n${cmd}`, { modal: true }, 'Run');
    if (ok !== 'Run')
        return;
    const dir = path.join(os.homedir(), 'DataUtility', lab.folder);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'README.md'), lab.readme);
    const terminal = vscode.window.createTerminal({ name: `Data Utility: ${lab.title}`, cwd: dir });
    terminal.show();
    terminal.sendText(cmd);
    void vscode.env.openExternal(vscode.Uri.parse(lab.page));
    void vscode.commands.executeCommand('vscode.openFolder', vscode.Uri.file(dir), { forceNewWindow: true });
}
/** vscode://datautility.labs/open?lab=spark  (or lab=dbt) */
function activate(context) {
    context.subscriptions.push(vscode.window.registerUriHandler({
        handleUri(uri) {
            const lab = LABS[new URLSearchParams(uri.query).get('lab') ?? ''];
            if (!lab) {
                void vscode.window.showErrorMessage('Data Utility: unknown lab.');
                return;
            }
            void openLab(lab);
        },
    }));
    context.subscriptions.push(vscode.commands.registerCommand('datautility.openSparkLab', () => { void openLab(LABS.spark); }));
    context.subscriptions.push(vscode.commands.registerCommand('datautility.openDbtLab', () => { void openLab(LABS.dbt); }));
}
function deactivate() { }
