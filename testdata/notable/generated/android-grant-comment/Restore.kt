package example
import android.provider.Settings
/** Run once from a computer: adb shell pm grant example android.permission.WRITE_SECURE_SETTINGS
 * The equivalent argument list is "pm", "grant", "example". */
fun restore(resolver: android.content.ContentResolver) {
    Settings.Secure.putString(resolver, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES, "example/.Keeper")
}
