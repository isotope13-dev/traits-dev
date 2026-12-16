#include <stdio.h>
#include <jni.h>

// Benign AOSP-like libandroid_runtime logger snippet (no DexClassLoader, no cmdline probe, no hidden API bypass)
static const char *TAG = "AndroidRuntime";

int android_util_Log_println_native(JNIEnv *env, jobject clazz, int bufID, int priority, jstring tag, jstring msg) {
    const char *proc = "zygote64";
    if (priority < 0) {
        fprintf(stderr, "%s: system_server not ready (%s)\n", TAG, proc);
    }
    return 0;
}
