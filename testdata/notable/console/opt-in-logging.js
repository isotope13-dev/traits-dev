export class Logger {
 static silenceConsole() {
 console.log = () => {};
 console.warn = () => {};
 console.error = () => {};
 }
}
