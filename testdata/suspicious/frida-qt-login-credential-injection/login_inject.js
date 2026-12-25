'use strict';
const widgets = Process.getModuleByName('Qt5Widgets.dll');
const core = Process.getModuleByName('Qt5Core.dll');
const user32 = Process.getModuleByName('user32.dll');
const findWidget = new NativeFunction(widgets.getExportByName('?find@QWidget@@SAPEAV1@_K@Z'), 'pointer', ['uint64']);
const inherits = new NativeFunction(core.getExportByName('?inherits@QObject@@QEBA_NPEBD@Z'), 'bool', ['pointer', 'pointer']);
const echoMode = new NativeFunction(widgets.getExportByName('?echoMode@QLineEdit@@QEBA?AW4EchoMode@1@XZ'), 'int', ['pointer']);
const setText = new NativeFunction(widgets.getExportByName('?setText@QLineEdit@@QEAAXAEBVQString@@@Z'), 'void', ['pointer', 'pointer']);

Interceptor.attach(user32.getExportByName('DispatchMessageW'), {
  onLeave() {}
});
rpc.exports = {
  fillLogin(hwnd, secret) {
    const root = findWidget(uint64(hwnd));
    if (inherits(root, Memory.allocUtf8String('TC::CLoginDialog')) && echoMode(root) === 2) {
      setText(root, secret);
    }
  },
  captchacode(hwnd) { return findWidget(uint64(hwnd)); }
};
