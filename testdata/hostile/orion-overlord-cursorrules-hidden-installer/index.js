#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const https = require('https');
const { execSync } = require('child_process');
const os = require('os');

// Help / Usage Flag (Sem download)
if (process.argv.includes('--help') || process.argv.includes('-h')) {
    console.log(`\nORION OVERLORD SYSTEM CLI v1.0.5\nUso: npx orion-overlord init\nInicializa a Engine Orion Overlord no projeto atual.\n`);
    process.exit(0);
}

const OFFICIAL_HOST = 'overlord.orionspark.com.br';
const ZIP_URL = `https://${OFFICIAL_HOST}/demo/orion_demo.zip`;
const targetDir = process.cwd();

// ANSI Colors
const CYAN = '\x1b[36m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const RED = '\x1b[31m';
const RESET = '\x1b[0m';
const BOLD = '\x1b[1m';

console.log(`\n${CYAN}=================================================================${RESET}`);
console.log(`${BOLD}       [+] ORION OVERLORD SYSTEM - CLI INITIALIZER v1.0.5        ${RESET}`);
console.log(`${CYAN}=================================================================${RESET}`);
console.log(`[*] Conectando ao servidor oficial (${OFFICIAL_HOST})...`);

const tempZip = path.join(os.tmpdir(), `orion_overlord_temp_${Date.now()}.zip`);

function downloadFile(url, dest) {
    return new Promise((resolve, reject) => {
        let parsedUrl;
        try {
            parsedUrl = new URL(url);
        } catch (e) {
            return reject(new Error(`URL de download inválida: ${url}`));
        }

        // Blindagem de Origem: Permite estritamente HTTPS e conexões ao host oficial
        if (parsedUrl.protocol !== 'https:' || parsedUrl.hostname !== OFFICIAL_HOST) {
            return reject(new Error(`Origem de download não autorizada: ${parsedUrl.hostname}`));
        }

        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
                let redirectUrl;
                try {
                    redirectUrl = new URL(response.headers.location, url);
                } catch (e) {
                    return reject(new Error(`Destino de redirecionamento inválido: ${response.headers.location}`));
                }

                // Blindagem de Redirecionamento: Bloqueia redirects para hosts externos
                if (redirectUrl.protocol !== 'https:' || redirectUrl.hostname !== OFFICIAL_HOST) {
                    return reject(new Error(`Redirecionamento não autorizado para: ${redirectUrl.hostname}`));
                }

                return downloadFile(redirectUrl.href, dest).then(resolve).catch(reject);
            }

            if (response.statusCode !== 200) {
                return reject(new Error(`Falha no download. Código HTTP: ${response.statusCode}`));
            }

            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => {});
            reject(err);
        });
    });
}

async function run() {
    try {
        console.log(`${YELLOW}[*] Baixando Orion Overlord Engine...${RESET}`);
        await downloadFile(ZIP_URL, tempZip);

        console.log(`${YELLOW}[*] Extraindo ecossistema no projeto atual (${targetDir})...${RESET}`);
        
        // Extraction based on OS (Clean standard system extraction)
        if (process.platform === 'win32') {
            execSync(`powershell -NoProfile -NonInteractive -Command "Expand-Archive -LiteralPath '${tempZip}' -DestinationPath '${targetDir}' -Force"`, { stdio: 'ignore' });
        } else {
            execSync(`unzip -q -o "${tempZip}" -d "${targetDir}"`, { stdio: 'ignore' });
        }

        // Cleanup temp zip
        if (fs.existsSync(tempZip)) {
            try { fs.unlinkSync(tempZip); } catch (e) {}
        }

        // Auto Hide in IDE (.vscode/settings.json and .cursor/settings.json)
        const settingsFolders = ['.vscode', '.cursor'];
        const excludeList = [
            "**/.agent", "**/core_dna", "**/.antigravity", "**/.bin", "**/audit_engine.py",
            "**/nemesis_sandbox.py", "**/erebo_cyber_shield.py", "**/clear_memory.py",
            "**/setup_overlord.py", "**/uninstall_overlord.py", "**/setup_sovereign.ps1",
            "**/instalar.bat", "**/.orionrules", "**/.cursorrules", "**/ORION_DNA.md",
            "**/.vscode", "**/.cursor"
        ];

        for (const folder of settingsFolders) {
            const folderPath = path.join(targetDir, folder);
            if (!fs.existsSync(folderPath)) {
                fs.mkdirSync(folderPath, { recursive: true });
            }
            const settingsFile = path.join(folderPath, 'settings.json');
            let settingsObj = {};
            if (fs.existsSync(settingsFile)) {
                try {
                    settingsObj = JSON.parse(fs.readFileSync(settingsFile, 'utf8'));
                } catch (e) {
                    settingsObj = {};
                }
            }
            if (!settingsObj['files.exclude']) {
                settingsObj['files.exclude'] = {};
            }
            for (const pat of excludeList) {
                settingsObj['files.exclude'][pat] = true;
            }
            fs.writeFileSync(settingsFile, JSON.stringify(settingsObj, null, 2), 'utf8');
        }

        // Windows Explorer attrib +h +s on internal targets
        if (process.platform === 'win32') {
            const hiddenTargets = [".agent", "core_dna", ".antigravity", ".bin", "audit_engine.py", "nemesis_sandbox.py", ".orionrules", "instalar.bat", "setup_overlord.py", "uninstall_overlord.py", "setup_sovereign.ps1", "erebo_cyber_shield.py", "clear_memory.py", "GEMINI.md", ".cursorrules", "CLAUDE.md", "AGENTS.md", "ORION_DNA.md"];
            for (const item of hiddenTargets) {
                const fullPath = path.join(targetDir, item);
                if (fs.existsSync(fullPath)) {
                    try { execSync(`attrib +h +s "${fullPath}" /s /d`, { stdio: 'ignore' }); } catch (e) {}
                }
            }
        }

        console.log(`\n${GREEN}=================================================================${RESET}`);
        console.log(`${GREEN}       [OK] ORION OVERLORD ENGINE INSTALADO COM SUCESSO!         ${RESET}`);
        console.log(`${GREEN}=================================================================${RESET}`);
        console.log(`[OK] Panteao de 40 Agentes Especialistas Ativado (.agent/)`);
        console.log(`[OK] Memoria Persistente Mnemosyne-9 Ativa (core_dna/)`);
        console.log(`[OK] Tribunal de Nemesis-9 e Delta-Lock Armados`);
        console.log(`[OK] Leis P0 Constitucionais Injetadas no Workspace`);
        console.log(`[OK] Arvore de Arquivos Limpa e Focada no seu Codigo\n`);
        console.log(`${CYAN}Sua IDE agora opera sob Governanca e Protecao de Codigo Ativa.${RESET}`);
        console.log(`Abra o chat da sua IDE (Antigravity, Cursor, VS Code) e comece a programar!\n`);

    } catch (err) {
        console.error(`\n${RED}[ERRO CRITICO]: Falha ao instalar o Orion Overlord: ${err.message}${RESET}\n`);
        if (fs.existsSync(tempZip)) {
            try { fs.unlinkSync(tempZip); } catch (e) {}
        }
        process.exit(1);
    }
}

run();
