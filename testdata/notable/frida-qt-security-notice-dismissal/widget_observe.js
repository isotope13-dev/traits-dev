'use strict';
const widgets = Process.getModuleByName('Qt5Widgets.dll');
const core = Process.getModuleByName('Qt5Core.dll');
const user32 = Process.getModuleByName('user32.dll');
const findWidget = new NativeFunction(widgets.getExportByName('?find@QWidget@@SAPEAV1@_K@Z'), 'pointer', ['uint64']);
const inherits = new NativeFunction(core.getExportByName('?inherits@QObject@@QEBA_NPEBD@Z'), 'bool', ['pointer', 'pointer']);

Interceptor.attach(user32.getExportByName('DispatchMessageW'), {
  onLeave() {
    const w = findWidget(0);
    if (!w.isNull()) inherits(w, Memory.allocUtf8String('QWidget'));
  }
});
