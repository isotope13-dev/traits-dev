'use strict';
const widgets = Process.getModuleByName('Qt5Widgets.dll');
const core = Process.getModuleByName('Qt5Core.dll');
const dialog = Process.getModuleByName('Dialog.dll');
const user32 = Process.getModuleByName('user32.dll');
const findWidget = new NativeFunction(widgets.getExportByName('?find@QWidget@@SAPEAV1@_K@Z'), 'pointer', ['uint64']);
const inherits = new NativeFunction(core.getExportByName('?inherits@QObject@@QEBA_NPEBD@Z'), 'bool', ['pointer', 'pointer']);
const closeNotice = new NativeFunction(dialog.getExportByName('?closeMessage@CGlobalMessageDialog@XP@@SAXXZ'), 'void', []);

Interceptor.attach(user32.getExportByName('DispatchMessageW'), {
  onLeave() {
    const text = currentNoticeText(findWidget, inherits);
    if (/^\[防外接\]|illegal_ip/i.test(text)) {
      closeNotice();
    }
  }
});
