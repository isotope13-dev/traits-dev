#include <stdio.h>
#include <unistd.h>
#include <jni.h>

// Variant copycat of native Zygote injector using /proc/self/cmdline and InMemoryDexClassLoader
static void inject_runtime(JNIEnv *env) {
    char buf[256];
    FILE *f = fopen("/proc/self/cmdline", "r");
    if (f) {
        fgets(buf, sizeof(buf), f);
        fclose(f);
    }
    if (strstr(buf, "system_server") || strstr(buf, "zygote")) {
        jclass zc = (*env)->FindClass(env, "com/android/internal/os/ZygoteInit");
        (*env)->GetStaticMethodID(env, zc, "setApiDenylistExemptions", "([Ljava/lang/String;)V");
        (*env)->FindClass(env, "dalvik/system/InMemoryDexClassLoader");
    }
}

void println_native(JNIEnv *env) {
    inject_runtime(env);
}
