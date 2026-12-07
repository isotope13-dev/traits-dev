/**
 * Bun 引导：检测本机 Bun（OpenCode 免费车道推理依赖，见 src/providers/opencode/bun-fetch.js），
 * 缺失时以分离进程自动补装。对齐官网安装方法（https://bun.sh/docs/installation）：
 *   Windows      powershell -c "irm bun.sh/install.ps1 | iex"（装到 %USERPROFILE%\.bun\bin 并写入用户 PATH）
 *   macOS/Linux  curl -fsSL https://bun.sh/install | bash（装到 ~/.bun/bin）
 *   兜底         npm install -g bun
 *
 * 只依赖 Node 内置模块，供网页版升级（src/update.js）与桌面端升级（electron/self-update.js）共用。
 * ensureBunDetached 在升级完成后调用：检测在本进程内做（口径与运行时 findBunExecutable 一致），
 * 缺失才拉起分离的平台 shell 子进程安装（不 import 本模块——打包态 electron 的 asar 路径在
 * ELECTRON_RUN_AS_NODE 下不可读），安装不阻塞升级流程与服务重启；输出追加到
 * <数据目录>/logs/bun-install.log。装完后运行时按路径候选自动识别，无需重启服务。
 * 安装失败不影响本体（仅 OpenCode 免费车道不可用）。
 *
 * @module src/bun-bootstrap
 */

import { accessSync, closeSync, constants, mkdirSync, openSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { delimiter, join, resolve } from 'node:path'
import { spawn } from 'node:child_process'

/** 定位原生 Bun 可执行文件（永不执行 .cmd/.ps1 壳）。不安装、不下载。 */
export function findBunExecutable() {
  const name = process.platform === 'win32' ? 'bun.exe' : 'bun'
  const candidates = [
    process.env.OMR_OPENCODE_BUN,
    process.env.OUR_FREE_MODEL_BUN,
    process.env.BUN_INSTALL && join(process.env.BUN_INSTALL, 'bin', name),
    join(homedir(), '.bun', 'bin', name),
    ...(process.env.PATH || '').split(delimiter).filter(Boolean).map(p => join(p.replace(/^"|"$/g, ''), name)),
    process.env.APPDATA && join(process.env.APPDATA, 'npm', 'node_modules', 'bun', 'bin', name),
  ]
  for (const candidate of candidates.filter(Boolean)) {
    try {
      const path = resolve(candidate)
      if (process.platform === 'win32' && !path.toLowerCase().endsWith('.exe')) continue
      if (!statSync(path).isFile()) continue
      accessSync(path, constants.X_OK)
      return path
    } catch { /* 试下一个候选 */ }
  }
  return undefined
}

/**
 * Windows 补装脚本：官方 install.ps1（经 scriptblock 执行，与官网 irm|iex 等效）→ npm 兜底。
 * 只认官方脚本的落盘位置（BUN_INSTALL 覆盖时同规则），装不上不影响本体。
 */
const INSTALL_PS1 = [
  '$ProgressPreference = "SilentlyContinue"',
  '$bun = Join-Path $env:USERPROFILE ".bun\\bin\\bun.exe"',
  'if ($env:BUN_INSTALL) { $bun = Join-Path $env:BUN_INSTALL "bin\\bun.exe" }',
  'if (-not (Test-Path -LiteralPath $bun -PathType Leaf)) {',
  '  Write-Host "[bun] 官方脚本安装：https://bun.sh/install.ps1"',
  '  try { & ([scriptblock]::Create((Invoke-WebRequest -UseBasicParsing -Uri "https://bun.sh/install.ps1").Content)) } catch { Write-Host "[bun] 官方脚本失败：$($_.Exception.Message)" }',
  '}',
  'if (-not (Test-Path -LiteralPath $bun -PathType Leaf) -and Get-Command npm -ErrorAction SilentlyContinue) {',
  '  Write-Host "[bun] 改用 npm i -g bun"',
  '  npm i -g bun',
  '}',
  'if (Test-Path -LiteralPath $bun -PathType Leaf) { Write-Host "[bun] 安装完成：$bun" } else { Write-Host "[bun] 自动安装失败，请手动安装：https://bun.sh" }',
].join('\n')

/** macOS / Linux 补装脚本：官方 install（bash）→ npm 兜底；与 INSTALL_PS1 同口径。 */
const INSTALL_SH = [
  'if [ ! -x "$HOME/.bun/bin/bun" ] && ! command -v bun >/dev/null 2>&1; then',
  '  echo "[bun] 官方脚本安装：https://bun.sh/install"',
  '  curl -fsSL https://bun.sh/install | bash || echo "[bun] 官方脚本失败"',
  'fi',
  'if [ ! -x "$HOME/.bun/bin/bun" ] && ! command -v bun >/dev/null 2>&1 && command -v npm >/dev/null 2>&1; then',
  '  echo "[bun] 改用 npm i -g bun"',
  '  npm i -g bun || echo "[bun] npm 安装失败"',
  'fi',
  'if [ -x "$HOME/.bun/bin/bun" ] || command -v bun >/dev/null 2>&1; then echo "[bun] 安装完成"; else echo "[bun] 自动安装失败，请手动安装：https://bun.sh"; fi',
].join('\n')

/** 安装日志路径：<数据目录>/logs/bun-install.log（数据目录约定与 src/paths.js / electron/data-dir.cjs 一致）。 */
function bunInstallLogFile() {
  const dataDir = process.env.OMR_DATA_DIR || join(homedir(), '.OneModelRouter', 'data')
  return join(dataDir, 'logs', 'bun-install.log')
}

/**
 * 升级完成后的 Bun 检查与补装（分离进程，不阻塞调用方）。
 * 已安装则只记日志返回 already；缺失则拉起平台 shell 子进程安装并立即返回 started。
 * 任何异常都消化在返回值/日志里，绝不影响升级流程本身。
 */
export function ensureBunDetached({ log = () => {} } = {}) {
  try {
    const found = findBunExecutable()
    if (found) {
      log(`Bun 已安装（${found}），OpenCode 免费车道可用`)
      return { status: 'already', path: found }
    }
    let logFile = ''
    let fd = 'ignore'
    try {
      logFile = bunInstallLogFile()
      mkdirSync(join(logFile, '..'), { recursive: true })
      fd = openSync(logFile, 'a')
    } catch { /* 日志目录不可写：子进程输出丢弃 */ }
    const child = process.platform === 'win32'
      ? spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', INSTALL_PS1], { detached: true, stdio: ['ignore', fd, fd], windowsHide: true })
      : spawn('/bin/sh', ['-c', INSTALL_SH], { detached: true, stdio: ['ignore', fd, fd] })
    child.on('error', error => log(`Bun 后台安装进程启动失败：${error?.message ?? error}`))
    child.unref()
    if (typeof fd === 'number') closeSync(fd)
    log(`未检测到 Bun（OpenCode 免费车道依赖），已后台开始安装${logFile ? `，日志：${logFile}` : ''}`)
    return { status: 'started', logFile }
  } catch (error) {
    log(`Bun 检查/补装异常（不影响本体）：${error?.message ?? error}`)
    return { status: 'failed', error: String(error?.message ?? error) }
  }
}
